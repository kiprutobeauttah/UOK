import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faUser, 
  faLock, 
  faChalkboardTeacher,
  faHome,
  faBook,
  faUsers,
  faCalendar,
  faFileAlt,
  faEnvelope,
  faBell,
  faSignOutAlt,
  faExclamationTriangle,
  faClock,
  faTasks,
  faSpinner,
  faCog
} from '@fortawesome/free-solid-svg-icons'
import { authApi, staffApi, unitsApi, announcementsApi } from '../services/api'
import CMSAdmin from './admin/CMSAdmin'
import FeeAdmin from './admin/FeeAdmin'
import ApplicationAdmin from './admin/ApplicationAdmin'
import StaffAdmin from './admin/StaffAdmin'
import LibraryAdmin from './admin/LibraryAdmin'
import RoleAdmin from './admin/RoleAdmin'

function StaffPortal({ onNavigateBack }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [activeAdminModule, setActiveAdminModule] = useState(null)
  const [staffIdInput, setStaffIdInput] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loading, setLoading] = useState(false)
  const [checkingAuth, setCheckingAuth] = useState(true)
  
  const [staffData, setStaffData] = useState(null)
  const [units, setUnits] = useState([])
  const [announcements, setAnnouncements] = useState([])

  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      authApi.getCurrentUser()
        .then(data => {
          if (data.type === 'staff') {
            setStaffData(data.user)
            setIsLoggedIn(true)
            loadStaffData()
          }
        })
        .catch(() => localStorage.removeItem('auth_token'))
        .finally(() => setCheckingAuth(false))
    } else {
      setCheckingAuth(false)
    }
  }, [])

  const loadStaffData = async () => {
    try {
      const [unitsData, announcementsData] = await Promise.all([
        unitsApi.getAll(),
        announcementsApi.getAll()
      ])
      setUnits(unitsData)
      setAnnouncements(announcementsData.filter(a => 
        a.target_audience === 'Staff' || a.target_audience === 'All'
      ).slice(0, 5))
    } catch (err) {
      console.error('Failed to load staff data:', err)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoading(true)
    
    try {
      const data = await authApi.staffLogin(staffIdInput, password)
      localStorage.setItem('auth_token', data.token)
      setStaffData(data.user)
      setIsLoggedIn(true)
      loadStaffData()
    } catch (err) {
      setLoginError(err.message || 'Invalid Staff ID or Password')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    setIsLoggedIn(false)
    setStaffData(null)
    setUnits([])
    setActiveAdminModule(null)
  }

  const pendingTasks = [
    { task: 'Grade Mid-Semester Exams', dueDate: 'Dec 10, 2025', priority: 'high' },
    { task: 'Submit Research Paper Review', dueDate: 'Dec 12, 2025', priority: 'medium' },
    { task: 'Prepare Final Exam', dueDate: 'Dec 15, 2025', priority: 'high' }
  ]

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1A4D8B] to-[#0F2E6B] flex items-center justify-center">
        <FontAwesomeIcon icon={faSpinner} spin className="text-5xl text-white" />
      </div>
    )
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1A4D8B] to-[#0F2E6B] flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <button onClick={onNavigateBack} className="mb-4 text-white/80 hover:text-white transition">
            ← Back to Home
          </button>
          <div className="text-center mb-8">
            <div className="inline-block bg-white p-4 rounded-full mb-4">
              <FontAwesomeIcon icon={faChalkboardTeacher} className="text-5xl text-[#1A4D8B]" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Staff Portal</h1>
            <p className="text-white/80">University of Kenya</p>
          </div>

          <div className="bg-white rounded-lg shadow-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Staff Login</h2>
            
            <form className="space-y-4" onSubmit={handleLogin}>
              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {loginError}
                </div>
              )}
              <div>
                <label className="block text-gray-700 font-medium mb-2">Staff ID</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faUser} className="absolute left-3 top-3 text-gray-400" />
                  <input 
                    type="text" 
                    value={staffIdInput}
                    onChange={(e) => setStaffIdInput(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1A4D8B]"
                    placeholder="e.g., STF001"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Password</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faLock} className="absolute left-3 top-3 text-gray-400" />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1A4D8B]"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#1A4D8B] text-white py-3 rounded-lg hover:bg-[#0F2E6B] transition font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading && <FontAwesomeIcon icon={faSpinner} spin />}
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200 bg-blue-50 -mx-8 -mb-8 px-8 py-4 rounded-b-lg">
              <p className="text-sm text-blue-800 font-medium mb-2">Demo Credentials:</p>
              <p className="text-sm text-blue-700">Staff ID: STF001 - STF008</p>
              <p className="text-sm text-blue-700">Password: any (no password set)</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Admin module views
  if (activeAdminModule) {
    const AdminComponent = {
      cms: CMSAdmin,
      fees: FeeAdmin,
      applications: ApplicationAdmin,
      staff: StaffAdmin,
      library: LibraryAdmin,
      roles: RoleAdmin
    }[activeAdminModule]

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-[#1A4D8B] text-white py-4 px-6 flex items-center justify-between">
          <button onClick={() => setActiveAdminModule(null)} className="flex items-center gap-2 hover:text-white/80">
            ← Back to Dashboard
          </button>
          <span className="font-semibold">{staffData?.first_name} {staffData?.last_name}</span>
        </div>
        {AdminComponent && <AdminComponent />}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-[#1A4D8B] text-white min-h-screen fixed left-0 top-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <FontAwesomeIcon icon={faChalkboardTeacher} className="text-3xl" />
            <div>
              <h1 className="text-lg font-bold">Staff Portal</h1>
              <p className="text-xs text-white/80">UOK</p>
            </div>
          </div>

          <div className="mb-6 pb-6 border-b border-white/20">
            <div className="text-sm font-semibold mb-1">{staffData?.first_name} {staffData?.last_name}</div>
            <div className="text-xs text-white/80">{staffData?.staff_id}</div>
            <div className="text-xs text-white/60 mt-1">{staffData?.position} - {staffData?.department}</div>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'dashboard', icon: faHome, label: 'Dashboard' },
              { id: 'units', icon: faBook, label: 'My Units' },
              { id: 'students', icon: faUsers, label: 'Students' },
              { id: 'schedule', icon: faCalendar, label: 'Schedule' },
              { id: 'admin', icon: faCog, label: 'Admin Panel' },
              { id: 'profile', icon: faUser, label: 'Profile' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-3 ${
                  activeTab === tab.id ? 'bg-white/20 text-white' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <FontAwesomeIcon icon={tab.icon} className="w-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>

          <div className="absolute bottom-6 left-6 right-6">
            <button 
              onClick={handleLogout}
              className="w-full px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition text-sm flex items-center justify-center gap-2"
            >
              <FontAwesomeIcon icon={faSignOutAlt} />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <div className="bg-white shadow-sm sticky top-0 z-10">
          <div className="px-8 py-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 capitalize">{activeTab}</h2>
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
              <FontAwesomeIcon icon={faBell} className="text-xl text-gray-600" />
              {announcements.length > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>}
            </button>
          </div>
        </div>

        <div className="p-8">
          {activeTab === 'dashboard' && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl text-gray-600">Welcome back,</h3>
                <p className="text-3xl font-bold text-gray-900">{staffData?.first_name}!</p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-gray-600 font-medium mb-2">My Units</h3>
                  <div className="text-4xl font-bold text-[#1A4D8B]">{units.length}</div>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-gray-600 font-medium mb-2">Department</h3>
                  <div className="text-xl font-bold text-[#1A4D8B]">{staffData?.department}</div>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-gray-600 font-medium mb-2">Position</h3>
                  <div className="text-xl font-bold text-[#1A4D8B]">{staffData?.position}</div>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-gray-600 font-medium mb-2">Pending Tasks</h3>
                  <div className="text-4xl font-bold text-orange-600">{pendingTasks.length}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <FontAwesomeIcon icon={faTasks} className="text-[#1A4D8B]" />
                    Pending Tasks
                  </h3>
                  <div className="space-y-3">
                    {pendingTasks.map((task, index) => (
                      <div key={index} className="flex items-center justify-between border-b pb-3 last:border-b-0">
                        <div>
                          <div className="font-semibold text-gray-900">{task.task}</div>
                          <div className="text-sm text-gray-500">Due: {task.dueDate}</div>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          task.priority === 'high' ? 'bg-red-100 text-red-700' : 
                          task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <FontAwesomeIcon icon={faBell} className="text-[#1A4D8B]" />
                    Announcements
                  </h3>
                  {announcements.length === 0 ? (
                    <p className="text-gray-500">No announcements</p>
                  ) : (
                    <div className="space-y-3">
                      {announcements.map((a) => (
                        <div key={a.id} className="border-b pb-3 last:border-b-0">
                          <div className="flex items-start gap-2">
                            <FontAwesomeIcon 
                              icon={a.priority === 'high' ? faExclamationTriangle : faBell} 
                              className={`mt-1 ${a.priority === 'high' ? 'text-red-600' : 'text-[#1A4D8B]'}`}
                            />
                            <div>
                              <div className="font-semibold text-gray-900">{a.title}</div>
                              <div className="text-sm text-gray-500">{formatDate(a.published_at)}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'units' && (
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {units.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <FontAwesomeIcon icon={faBook} className="text-4xl mb-4 text-gray-300" />
                  <p>No units assigned</p>
                </div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">School</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Schedule</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Capacity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {units.map((unit) => (
                      <tr key={unit.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-semibold text-gray-900">{unit.code}</td>
                        <td className="px-6 py-4">{unit.name}</td>
                        <td className="px-6 py-4">{unit.school || unit.department}</td>
                        <td className="px-6 py-4">{unit.schedule || '-'}</td>
                        <td className="px-6 py-4">{unit.enrolled || 0}/{unit.capacity || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {activeTab === 'students' && (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <FontAwesomeIcon icon={faUsers} className="text-6xl text-gray-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Student Management</h3>
              <p className="text-gray-500">View and manage students enrolled in your units</p>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Weekly Schedule</h3>
              <div className="space-y-4">
                {units.map((unit) => (
                  <div key={unit.id} className="border-l-4 border-[#1A4D8B] pl-4 py-3 bg-gray-50 rounded-r">
                    <div className="font-bold text-gray-900">{unit.name}</div>
                    <div className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                      <FontAwesomeIcon icon={faClock} />
                      {unit.schedule || 'Schedule not set'}
                    </div>
                    <div className="text-sm text-gray-500">{unit.code}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'admin' && (
            <div>
              <p className="text-gray-600 mb-6">Access administrative functions</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { id: 'cms', label: 'Content Management', desc: 'Manage website content' },
                  { id: 'fees', label: 'Fee Management', desc: 'Manage student fees' },
                  { id: 'applications', label: 'Applications', desc: 'Review applications' },
                  { id: 'staff', label: 'Staff Management', desc: 'Manage staff records' },
                  { id: 'library', label: 'Library', desc: 'Manage library resources' },
                  { id: 'roles', label: 'Roles & Permissions', desc: 'Manage user roles' }
                ].map(module => (
                  <button
                    key={module.id}
                    onClick={() => setActiveAdminModule(module.id)}
                    className="bg-white rounded-lg shadow-lg p-6 text-left hover:shadow-xl transition"
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{module.label}</h3>
                    <p className="text-sm text-gray-500">{module.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Personal Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">First Name</label>
                      <input type="text" value={staffData?.first_name || ''} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Last Name</label>
                      <input type="text" value={staffData?.last_name || ''} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Staff ID</label>
                    <input type="text" value={staffData?.staff_id || ''} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                    <input type="email" value={staffData?.email || ''} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Department</label>
                      <input type="text" value={staffData?.department || ''} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Position</label>
                      <input type="text" value={staffData?.position || ''} className="w-full px-4 py-2 border rounded-lg bg-gray-50" readOnly />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded flex items-center gap-3">
                    <FontAwesomeIcon icon={faFileAlt} className="text-[#1A4D8B]" />
                    <span>Download Pay Slip</span>
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded flex items-center gap-3">
                    <FontAwesomeIcon icon={faEnvelope} className="text-[#1A4D8B]" />
                    <span>Contact HR</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StaffPortal
