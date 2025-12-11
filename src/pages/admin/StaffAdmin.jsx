import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUsers,
  faUserPlus,
  faSearch,
  faEdit,
  faTrash,
  faSpinner,
  faTimes,
  faSave,
  faKey,
  faEnvelope,
  faPhone,
  faBook,
  faCheckCircle
} from '@fortawesome/free-solid-svg-icons'
import { staffApi, unitsApi } from '../../services/api'

function StaffAdmin() {
  const [activeTab, setActiveTab] = useState('all')
  const [staff, setStaff] = useState([])
  const [units, setUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingStaff, setEditingStaff] = useState(null)
  const [formData, setFormData] = useState({})
  const [selectedUnits, setSelectedUnits] = useState([])
  const [createdCredentials, setCreatedCredentials] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [staffData, unitsData] = await Promise.all([
        staffApi.getAll(),
        unitsApi.getAll()
      ])
      setStaff(staffData)
      setUnits(unitsData)
    } catch (err) {
      console.error('Failed to load data:', err)
    } finally {
      setLoading(false)
    }
  }

  const stats = {
    total: staff.length,
    faculty: staff.filter(s => s.staff_type === 'faculty').length,
    administrative: staff.filter(s => s.staff_type === 'administrative').length,
    support: staff.filter(s => s.staff_type === 'support').length
  }

  const filteredStaff = staff.filter(s => {
    const matchesSearch = !searchTerm ||
      `${s.first_name} ${s.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.staff_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = activeTab === 'all' || s.staff_type === activeTab
    return matchesSearch && matchesType
  })

  const openAddModal = () => {
    setEditingStaff(null)
    setFormData({
      first_name: '',
      last_name: '',
      department: '',
      school: '',
      position: '',
      staff_type: 'faculty',
      phone: '',
      status: 'active'
    })
    setSelectedUnits([])
    setCreatedCredentials(null)
    setShowModal(true)
  }

  const openEditModal = (staffMember) => {
    setEditingStaff(staffMember)
    setFormData(staffMember)
    setSelectedUnits(staffMember.assigned_units?.map(u => u.id) || [])
    setCreatedCredentials(null)
    setShowModal(true)
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      const dataToSend = { ...formData, unit_ids: selectedUnits }
      
      if (editingStaff) {
        await staffApi.update(editingStaff.id, dataToSend)
        setShowModal(false)
      } else {
        const result = await staffApi.create(dataToSend)
        setCreatedCredentials({
          email: result.email,
          password: result.generated_password || formData.phone
        })
      }
      loadData()
    } catch (err) {
      alert('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this staff member?')) return
    try {
      await staffApi.delete(id)
      loadData()
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  const handleResetPassword = async (staffMember) => {
    if (!confirm(`Reset password for ${staffMember.first_name} ${staffMember.last_name} to their phone number?`)) return
    try {
      const response = await fetch(`http://localhost:3001/api/staff/${staffMember.id}/reset-password`, { method: 'POST' })
      const data = await response.json()
      if (response.ok) {
        alert(`Password reset successfully!\nNew password: ${data.password}`)
      } else {
        alert('Error: ' + data.error)
      }
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  const toggleUnit = (unitId) => {
    setSelectedUnits(prev =>
      prev.includes(unitId)
        ? prev.filter(id => id !== unitId)
        : [...prev, unitId]
    )
  }

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-orange-600 text-white min-h-screen">
        <div className="p-6">
          <div className="mb-8">
            <h2 className="text-xl font-bold">Staff Admin</h2>
            <p className="text-xs text-white/80">Staff Management</p>
          </div>
          <nav className="space-y-2">
            {[
              { id: 'all', label: 'All Staff' },
              { id: 'faculty', label: 'Faculty' },
              { id: 'administrative', label: 'Administrative' },
              { id: 'support', label: 'Support Staff' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  activeTab === tab.id ? 'bg-white/20' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            {activeTab === 'all' ? 'All Staff' : `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Staff`}
          </h1>
          <button
            onClick={openAddModal}
            className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faUserPlus} /> Add Staff
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Staff', count: stats.total, color: 'orange' },
            { label: 'Faculty', count: stats.faculty, color: 'blue' },
            { label: 'Administrative', count: stats.administrative, color: 'green' },
            { label: 'Support', count: stats.support, color: 'purple' }
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-500 text-sm">{stat.label}</p>
              <p className={`text-3xl font-bold text-${stat.color}-600`}>{stat.count}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, staff ID, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg"
            />
          </div>
        </div>

        {/* Staff Table */}
        {loading ? (
          <div className="flex justify-center py-12">
            <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-orange-600" />
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Staff ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Units</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredStaff.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-sm">{s.staff_id}</td>
                    <td className="px-4 py-3 font-medium">{s.first_name} {s.last_name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{s.email}</td>
                    <td className="px-4 py-3 text-sm">{s.department || s.school || '-'}</td>
                    <td className="px-4 py-3 text-sm">{s.position || '-'}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${
                        s.staff_type === 'faculty' ? 'bg-blue-100 text-blue-700' :
                        s.staff_type === 'administrative' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {s.staff_type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {s.assigned_units?.length || 0} units
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        s.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEditModal(s)} className="text-blue-600 hover:text-blue-800" title="Edit">
                          <FontAwesomeIcon icon={faEdit} />
                        </button>
                        <button onClick={() => handleResetPassword(s)} className="text-orange-600 hover:text-orange-800" title="Reset Password">
                          <FontAwesomeIcon icon={faKey} />
                        </button>
                        <button onClick={() => handleDelete(s.id)} className="text-red-600 hover:text-red-800" title="Delete">
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredStaff.length === 0 && (
              <div className="text-center py-8 text-gray-500">No staff found</div>
            )}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold">{editingStaff ? 'Edit Staff' : 'Add New Staff'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <FontAwesomeIcon icon={faTimes} className="text-xl" />
              </button>
            </div>
            
            {/* Show credentials after creation */}
            {createdCredentials && (
              <div className="mx-6 mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 text-green-700 font-bold mb-2">
                  <FontAwesomeIcon icon={faCheckCircle} />
                  Staff Created Successfully!
                </div>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faEnvelope} className="text-gray-500" />
                    <span className="font-medium">Email:</span> {createdCredentials.email}
                  </p>
                  <p className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faKey} className="text-gray-500" />
                    <span className="font-medium">Password:</span> {createdCredentials.password}
                  </p>
                </div>
                <button
                  onClick={() => { setShowModal(false); setCreatedCredentials(null); }}
                  className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Done
                </button>
              </div>
            )}

            {!createdCredentials && (
              <>
                <div className="p-6 flex-1 overflow-y-auto space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">First Name *</label>
                      <input
                        type="text"
                        value={formData.first_name || ''}
                        onChange={e => setFormData({ ...formData, first_name: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Last Name *</label>
                      <input
                        type="text"
                        value={formData.last_name || ''}
                        onChange={e => setFormData({ ...formData, last_name: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  {!editingStaff && formData.first_name && formData.last_name && (
                    <div className="p-3 bg-blue-50 rounded-lg text-sm">
                      <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-blue-600" />
                      Auto-generated email: <strong>{formData.first_name.toLowerCase()}.{formData.last_name.toLowerCase()}@uok.ac.ke</strong>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone Number * (used as password)</label>
                      <div className="relative">
                        <FontAwesomeIcon icon={faPhone} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          type="text"
                          value={formData.phone || ''}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 border rounded-lg"
                          placeholder="0712345678"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Staff Type *</label>
                      <select
                        value={formData.staff_type || 'faculty'}
                        onChange={e => setFormData({ ...formData, staff_type: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg"
                      >
                        <option value="faculty">Faculty (Teaching)</option>
                        <option value="administrative">Administrative</option>
                        <option value="support">Support Staff</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">School/Department</label>
                      <select
                        value={formData.school || ''}
                        onChange={e => setFormData({ ...formData, school: e.target.value, department: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg"
                      >
                        <option value="">Select...</option>
                        <option value="Computing">School of Computing</option>
                        <option value="Engineering">School of Engineering</option>
                        <option value="Law">School of Law</option>
                        <option value="Nursing">School of Nursing</option>
                        <option value="Education">School of Education</option>
                        <option value="Administration">Administration</option>
                        <option value="Library">Library</option>
                        <option value="Finance">Finance</option>
                        <option value="HR">Human Resources</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Position</label>
                      <input
                        type="text"
                        value={formData.position || ''}
                        onChange={e => setFormData({ ...formData, position: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg"
                        placeholder="e.g., Senior Lecturer, Dean, Librarian"
                      />
                    </div>
                  </div>

                  {editingStaff && (
                    <div>
                      <label className="block text-sm font-medium mb-1">Status</label>
                      <select
                        value={formData.status || 'active'}
                        onChange={e => setFormData({ ...formData, status: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg"
                      >
                        <option value="active">Active</option>
                        <option value="on_leave">On Leave</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>
                  )}

                  {/* Unit Assignment (for faculty) */}
                  {formData.staff_type === 'faculty' && (
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        <FontAwesomeIcon icon={faBook} className="mr-2" />
                        Assign Units ({selectedUnits.length} selected)
                      </label>
                      <div className="border rounded-lg max-h-48 overflow-y-auto p-2 space-y-1">
                        {units
                          .filter(u => !formData.school || u.school === formData.school)
                          .map(unit => (
                            <label
                              key={unit.id}
                              className={`flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-gray-50 ${
                                selectedUnits.includes(unit.id) ? 'bg-orange-50' : ''
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={selectedUnits.includes(unit.id)}
                                onChange={() => toggleUnit(unit.id)}
                                className="rounded text-orange-600"
                              />
                              <span className="font-mono text-sm text-gray-500">{unit.code}</span>
                              <span className="text-sm">{unit.name}</span>
                            </label>
                          ))}
                        {units.filter(u => !formData.school || u.school === formData.school).length === 0 && (
                          <p className="text-gray-500 text-sm p-2">No units available for this school</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
                  <button onClick={() => setShowModal(false)} className="px-6 py-2 border rounded-lg hover:bg-gray-100">
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={loading || !formData.first_name || !formData.last_name || !formData.phone}
                    className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center gap-2 disabled:opacity-50"
                  >
                    {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : <FontAwesomeIcon icon={faSave} />}
                    {editingStaff ? 'Update' : 'Create Staff'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default StaffAdmin
