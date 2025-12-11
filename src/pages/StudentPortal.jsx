import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faUser, 
  faLock, 
  faGraduationCap,
  faHome,
  faBook,
  faCalendar,
  faFileAlt,
  faCreditCard,
  faChartLine,
  faEnvelope,
  faBell,
  faSignOutAlt,
  faCheckCircle,
  faExclamationTriangle,
  faDownload,
  faClock,
  faSpinner
} from '@fortawesome/free-solid-svg-icons'
import { authApi, studentsApi, announcementsApi, unitsApi } from '../services/api'

function StudentPortal({ onNavigateBack }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [studentId, setStudentId] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loading, setLoading] = useState(false)
  const [checkingAuth, setCheckingAuth] = useState(true)
  
  // Data from API
  const [studentData, setStudentData] = useState(null)
  const [units, setUnits] = useState([])
  const [announcements, setAnnouncements] = useState([])

  // Check existing auth on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      authApi.getCurrentUser()
        .then(data => {
          if (data.type === 'student') {
            setStudentData(data.user)
            setIsLoggedIn(true)
            loadStudentData(data.user.id)
          }
        })
        .catch(() => localStorage.removeItem('auth_token'))
        .finally(() => setCheckingAuth(false))
    } else {
      setCheckingAuth(false)
    }
  }, [])

  const loadStudentData = async (studentUuid) => {
    try {
      const [unitsData, announcementsData] = await Promise.all([
        studentsApi.getUnits(studentUuid),
        announcementsApi.getAll()
      ])
      setUnits(unitsData)
      setAnnouncements(announcementsData.filter(a => 
        a.target_audience === 'Students' || a.target_audience === 'All'
      ).slice(0, 5))
    } catch (err) {
      console.error('Failed to load student data:', err)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoading(true)
    
    try {
      const data = await authApi.studentLogin(studentId, password)
      localStorage.setItem('auth_token', data.token)
      setStudentData(data.user)
      setIsLoggedIn(true)
      loadStudentData(data.user.id)
    } catch (err) {
      setLoginError(err.message || 'Invalid Student ID or Password')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    setIsLoggedIn(false)
    setStudentData(null)
    setUnits([])
  }

  const feeStatus = {
    totalFee: 150000,
    paidAmount: 100000,
    balance: 50000,
    dueDate: 'Jan 15, 2026'
  }

  const upcomingClasses = [
    { course: 'Software Engineering', time: '9:00 AM - 11:00 AM', room: 'Lab 3A', day: 'Monday' },
    { course: 'Computer Networks', time: '2:00 PM - 4:00 PM', room: 'Room 201', day: 'Monday' },
    { course: 'Web Development', time: '10:00 AM - 12:00 PM', room: 'Lab 2B', day: 'Tuesday' }
  ]

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F] flex items-center justify-center">
        <FontAwesomeIcon icon={faSpinner} spin className="text-5xl text-white" />
      </div>
    )
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F] flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <button onClick={onNavigateBack} className="mb-4 text-white/80 hover:text-white transition">
            ← Back to Home
          </button>
          <div className="text-center mb-8">
            <div className="inline-block bg-white p-4 rounded-full mb-4">
              <FontAwesomeIcon icon={faGraduationCap} className="text-5xl text-[#8B1A1A]" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Student Portal</h1>
            <p className="text-white/80">University of Kenya</p>
          </div>

          <div className="bg-white rounded-lg shadow-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Login to Your Account</h2>
            
            <form className="space-y-4" onSubmit={handleLogin}>
              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {loginError}
                </div>
              )}
              <div>
                <label className="block text-gray-700 font-medium mb-2">Student ID</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faUser} className="absolute left-3 top-3 text-gray-400" />
                  <input 
                    type="text" 
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1A1A]"
                    placeholder="e.g., STU001"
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
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1A1A]"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#8B1A1A] text-white py-3 rounded-lg hover:bg-[#6B0F0F] transition font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading && <FontAwesomeIcon icon={faSpinner} spin />}
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200 bg-blue-50 -mx-8 -mb-8 px-8 py-4 rounded-b-lg">
              <p className="text-sm text-blue-800 font-medium mb-2">Demo Credentials:</p>
              <p className="text-sm text-blue-700">Student ID: STU001 - STU008</p>
              <p className="text-sm text-blue-700">Password: any (no password set)</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-[#8B1A1A] text-white min-h-screen fixed left-0 top-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <FontAwesomeIcon icon={faGraduationCap} className="text-3xl" />
            <div>
              <h1 className="text-lg font-bold">Student Portal</h1>
              <p className="text-xs text-white/80">UOK</p>
            </div>
          </div>

          <div className="mb-6 pb-6 border-b border-white/20">
            <div className="text-sm font-semibold mb-1">{studentData?.first_name} {studentData?.last_name}</div>
            <div className="text-xs text-white/80">{studentData?.student_id}</div>
            <div className="text-xs text-white/60 mt-1">{studentData?.program_name || 'Program not assigned'}</div>
          </div>

          <nav className="space-y-2">
            {['dashboard', 'units', 'grades', 'fees', 'profile'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-3 ${
                  activeTab === tab ? 'bg-white/20 text-white' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <FontAwesomeIcon icon={
                  tab === 'dashboard' ? faHome :
                  tab === 'units' ? faBook :
                  tab === 'grades' ? faChartLine :
                  tab === 'fees' ? faCreditCard : faUser
                } className="w-5" />
                <span className="font-medium capitalize">{tab === 'grades' ? 'Grades' : tab}</span>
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
            <h2 className="text-2xl font-bold text-gray-900 capitalize">
              {activeTab === 'grades' ? 'Academic Performance' : activeTab === 'fees' ? 'Fee Statement' : activeTab}
            </h2>
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
              <FontAwesomeIcon icon={faBell} className="text-xl text-gray-600" />
              {announcements.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
          </div>
        </div>

        <div className="p-8">
          {activeTab === 'dashboard' && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl text-gray-600">Welcome back,</h3>
                <p className="text-3xl font-bold text-gray-900">{studentData?.first_name}!</p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600 font-medium">GPA</h3>
                    <FontAwesomeIcon icon={faChartLine} className="text-[#8B1A1A] text-xl" />
                  </div>
                  <div className="text-4xl font-bold text-[#8B1A1A]">{studentData?.gpa || 'N/A'}</div>
                  <p className="text-sm text-gray-500 mt-1">Year {studentData?.year || '-'}</p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600 font-medium">Enrolled Units</h3>
                    <FontAwesomeIcon icon={faBook} className="text-[#8B1A1A] text-xl" />
                  </div>
                  <div className="text-4xl font-bold text-[#8B1A1A]">{units.length}</div>
                  <p className="text-sm text-gray-500 mt-1">This semester</p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600 font-medium">Fee Balance</h3>
                    <FontAwesomeIcon icon={faCreditCard} className="text-[#8B1A1A] text-xl" />
                  </div>
                  <div className="text-4xl font-bold text-[#8B1A1A]">KES {feeStatus.balance.toLocaleString()}</div>
                  <p className="text-sm text-red-600 mt-1">Due: {feeStatus.dueDate}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <FontAwesomeIcon icon={faCalendar} className="text-[#8B1A1A]" />
                    Upcoming Classes
                  </h3>
                  <div className="space-y-3">
                    {upcomingClasses.map((cls, index) => (
                      <div key={index} className="border-l-4 border-[#8B1A1A] pl-4 py-2">
                        <div className="font-bold text-gray-900">{cls.course}</div>
                        <div className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                          <FontAwesomeIcon icon={faClock} />
                          {cls.time}
                        </div>
                        <div className="text-sm text-gray-500">{cls.room} • {cls.day}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <FontAwesomeIcon icon={faBell} className="text-[#8B1A1A]" />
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
                              className={`mt-1 ${a.priority === 'high' ? 'text-red-600' : 'text-[#8B1A1A]'}`}
                            />
                            <div className="flex-1">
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
            <div>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {units.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <FontAwesomeIcon icon={faBook} className="text-4xl mb-4 text-gray-300" />
                    <p>No units enrolled yet</p>
                  </div>
                ) : (
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credits</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Instructor</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {units.map((unit) => (
                        <tr key={unit.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">{unit.code}</td>
                          <td className="px-6 py-4">{unit.name}</td>
                          <td className="px-6 py-4">{unit.credits}</td>
                          <td className="px-6 py-4">{unit.instructor || '-'}</td>
                          <td className="px-6 py-4">
                            <span className={`font-bold ${unit.grade ? 'text-green-600' : 'text-gray-400'}`}>
                              {unit.grade || 'Pending'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {activeTab === 'grades' && (
            <div>
              <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Current GPA</h3>
                    <div className="text-5xl font-bold text-[#8B1A1A] mb-2">{studentData?.gpa || 'N/A'}</div>
                    <p className="text-gray-600">Year {studentData?.year}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Status</h3>
                    <div className="text-2xl font-bold text-green-600 mb-2">{studentData?.status || 'Active'}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {units.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">No grades available</div>
                ) : (
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credits</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {units.map((unit) => (
                        <tr key={unit.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-semibold">{unit.code}</td>
                          <td className="px-6 py-4">{unit.name}</td>
                          <td className="px-6 py-4">{unit.credits}</td>
                          <td className="px-6 py-4 font-bold">{unit.grade || '-'}</td>
                          <td className="px-6 py-4">
                            {unit.grade ? (
                              <FontAwesomeIcon icon={faCheckCircle} className="text-green-600" />
                            ) : (
                              <span className="text-gray-500 text-sm">Pending</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {activeTab === 'fees' && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-gray-600 font-medium mb-2">Total Fee</h3>
                  <div className="text-3xl font-bold text-gray-900">KES {feeStatus.totalFee.toLocaleString()}</div>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-gray-600 font-medium mb-2">Amount Paid</h3>
                  <div className="text-3xl font-bold text-green-600">KES {feeStatus.paidAmount.toLocaleString()}</div>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-gray-600 font-medium mb-2">Balance</h3>
                  <div className="text-3xl font-bold text-red-600">KES {feeStatus.balance.toLocaleString()}</div>
                  <p className="text-sm text-gray-500 mt-1">Due: {feeStatus.dueDate}</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Payment Options</h3>
                <div className="space-y-3">
                  <button className="w-full px-6 py-3 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-semibold">
                    Pay via M-Pesa
                  </button>
                  <button className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-semibold">
                    Pay via Bank Transfer
                  </button>
                  <button className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-semibold flex items-center justify-center gap-2">
                    <FontAwesomeIcon icon={faDownload} />
                    Download Fee Statement
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Personal Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">First Name</label>
                      <input type="text" value={studentData?.first_name || ''} className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" readOnly />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Last Name</label>
                      <input type="text" value={studentData?.last_name || ''} className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" readOnly />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Student ID</label>
                    <input type="text" value={studentData?.student_id || ''} className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                    <input type="email" value={studentData?.email || ''} className="w-full px-4 py-2 border border-gray-300 rounded-lg" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Program</label>
                    <input type="text" value={studentData?.program_name || 'Not assigned'} className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" readOnly />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Year</label>
                      <input type="text" value={`Year ${studentData?.year || '-'}`} className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" readOnly />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">GPA</label>
                      <input type="text" value={studentData?.gpa || 'N/A'} className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" readOnly />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded transition flex items-center gap-3">
                    <FontAwesomeIcon icon={faFileAlt} className="text-[#8B1A1A]" />
                    <span className="font-medium">Download Transcript</span>
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded transition flex items-center gap-3">
                    <FontAwesomeIcon icon={faDownload} className="text-[#8B1A1A]" />
                    <span className="font-medium">Download ID Card</span>
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded transition flex items-center gap-3">
                    <FontAwesomeIcon icon={faEnvelope} className="text-[#8B1A1A]" />
                    <span className="font-medium">Contact Support</span>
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

export default StudentPortal
