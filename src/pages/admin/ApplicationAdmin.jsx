import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faFileAlt,
  faCheckCircle,
  faTimesCircle,
  faClock,
  faSearch,
  faEye,
  faCheck,
  faTimes,
  faSpinner
} from '@fortawesome/free-solid-svg-icons'
import { applicationsApi } from '../../services/api'

function ApplicationAdmin() {
  const [activeTab, setActiveTab] = useState('all')
  const [applications, setApplications] = useState([])
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0, under_review: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedApp, setSelectedApp] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadData()
  }, [activeTab])

  const loadData = async () => {
    setLoading(true)
    try {
      const [appsData, statsData] = await Promise.all([
        applicationsApi.getAll(activeTab === 'all' ? null : activeTab),
        applicationsApi.getStats()
      ])
      setApplications(appsData)
      setStats(statsData)
    } catch (err) {
      console.error('Failed to load applications:', err)
    } finally {
      setLoading(false)
    }
  }

  const [approvalResult, setApprovalResult] = useState(null)

  const updateStatus = async (id, status) => {
    try {
      const result = await applicationsApi.updateStatus(id, { status })
      if (status === 'approved' && result.studentAccount) {
        setApprovalResult(result.studentAccount)
      } else {
        loadData()
        setSelectedApp(null)
      }
    } catch (err) {
      alert('Failed to update: ' + err.message)
    }
  }

  const closeApprovalResult = () => {
    setApprovalResult(null)
    setSelectedApp(null)
    loadData()
  }

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  const filteredApps = applications.filter(app => 
    !searchTerm || 
    app.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.application_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    approved: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
    under_review: 'bg-blue-100 text-blue-700'
  }

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-blue-600 text-white min-h-screen">
        <div className="p-6">
          <div className="mb-8">
            <h2 className="text-xl font-bold">Applications</h2>
            <p className="text-xs text-white/80">Admissions Management</p>
          </div>
          <nav className="space-y-2">
            {[
              { id: 'all', label: 'All Applications', count: stats.total },
              { id: 'pending', label: 'Pending', count: stats.pending },
              { id: 'under_review', label: 'Under Review', count: stats.under_review },
              { id: 'approved', label: 'Approved', count: stats.approved },
              { id: 'rejected', label: 'Rejected', count: stats.rejected }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex justify-between items-center ${
                  activeTab === tab.id ? 'bg-white/20' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <span>{tab.label}</span>
                <span className="bg-white/20 px-2 py-0.5 rounded text-xs">{tab.count || 0}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            {activeTab === 'all' ? 'All Applications' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace('_', ' ')} Applications
          </h1>
          <div className="relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by name, email, or app number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-lg w-80"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total || 0}</p>
              </div>
              <FontAwesomeIcon icon={faFileAlt} className="text-3xl text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pending || 0}</p>
              </div>
              <FontAwesomeIcon icon={faClock} className="text-3xl text-yellow-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Approved</p>
                <p className="text-3xl font-bold text-green-600">{stats.approved || 0}</p>
              </div>
              <FontAwesomeIcon icon={faCheckCircle} className="text-3xl text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Rejected</p>
                <p className="text-3xl font-bold text-red-600">{stats.rejected || 0}</p>
              </div>
              <FontAwesomeIcon icon={faTimesCircle} className="text-3xl text-red-600" />
            </div>
          </div>
        </div>

        {/* Applications Table */}
        {loading ? (
          <div className="flex justify-center py-12">
            <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-blue-600" />
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">App #</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applicant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Program</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submitted</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredApps.map(app => (
                  <tr key={app.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-mono text-sm">{app.application_number}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{app.first_name} {app.last_name}</div>
                      <div className="text-sm text-gray-500">{app.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm">{app.program_name || '-'}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{formatDate(app.submitted_at)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium uppercase ${statusColors[app.status] || 'bg-gray-100'}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => setSelectedApp(app)} className="text-blue-600 hover:text-blue-800 mr-3">
                        <FontAwesomeIcon icon={faEye} /> View
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredApps.length === 0 && (
                  <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">No applications found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-xl font-bold">Application Details</h2>
                <p className="text-sm text-gray-500">{selectedApp.application_number}</p>
              </div>
              <button onClick={() => setSelectedApp(null)} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded text-sm font-medium uppercase ${statusColors[selectedApp.status]}`}>
                  {selectedApp.status}
                </span>
                <span className="text-sm text-gray-500">Submitted: {formatDate(selectedApp.submitted_at)}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-medium">{selectedApp.first_name} {selectedApp.last_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{selectedApp.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium">{selectedApp.phone || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Gender</p>
                  <p className="font-medium capitalize">{selectedApp.gender || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">National ID</p>
                  <p className="font-medium">{selectedApp.national_id || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date of Birth</p>
                  <p className="font-medium">{selectedApp.date_of_birth ? formatDate(selectedApp.date_of_birth) : '-'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-500">Program Applied</p>
                  <p className="font-medium">{selectedApp.program_name || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Previous School</p>
                  <p className="font-medium">{selectedApp.previous_school || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Grade Achieved</p>
                  <p className="font-medium">{selectedApp.grade_achieved || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Guardian</p>
                  <p className="font-medium">{selectedApp.guardian_name || '-'} ({selectedApp.guardian_relationship || '-'})</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Guardian Phone</p>
                  <p className="font-medium">{selectedApp.guardian_phone || '-'}</p>
                </div>
              </div>

              {selectedApp.status === 'pending' && (
                <div className="flex gap-3 pt-4 border-t">
                  <button onClick={() => updateStatus(selectedApp.id, 'under_review')} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Mark Under Review
                  </button>
                  <button onClick={() => updateStatus(selectedApp.id, 'approved')} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2">
                    <FontAwesomeIcon icon={faCheck} /> Approve
                  </button>
                  <button onClick={() => updateStatus(selectedApp.id, 'rejected')} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2">
                    <FontAwesomeIcon icon={faTimes} /> Reject
                  </button>
                </div>
              )}
              {selectedApp.status === 'under_review' && (
                <div className="flex gap-3 pt-4 border-t">
                  <button onClick={() => updateStatus(selectedApp.id, 'approved')} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2">
                    <FontAwesomeIcon icon={faCheck} /> Approve
                  </button>
                  <button onClick={() => updateStatus(selectedApp.id, 'rejected')} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2">
                    <FontAwesomeIcon icon={faTimes} /> Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Approval Success Modal */}
      {approvalResult && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faCheckCircle} className="text-4xl text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Approved!</h2>
              <p className="text-gray-600 mb-6">Student account has been created successfully.</p>
              
              <div className="bg-gray-50 rounded-lg p-4 text-left mb-6">
                <h3 className="font-bold text-gray-900 mb-3">Student Account Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Name:</span>
                    <span className="font-medium">{approvalResult.first_name} {approvalResult.last_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Registration No:</span>
                    <span className="font-mono font-bold text-[#8B1A1A]">{approvalResult.student_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Email:</span>
                    <span className="font-medium">{approvalResult.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Default Password:</span>
                    <span className="font-mono font-bold text-blue-600">{approvalResult.default_password}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">
                The student can now login to the Student Portal using their Registration Number and phone number as password.
              </p>
              
              <button 
                onClick={closeApprovalResult}
                className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ApplicationAdmin
