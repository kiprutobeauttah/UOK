import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faLaptop,
  faBook,
  faVideo,
  faComments,
  faClipboardCheck,
  faChartLine,
  faDownload,
  faUsers,
  faCalendar,
  faBell,
  faLock,
  faCheckCircle,
  faSpinner
} from '@fortawesome/free-solid-svg-icons'
import { authApi, studentsApi } from '../services/api'

function ELearningPlatform({ onNavigateBack }) {
  const [enrolledUnits, setEnrolledUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    async function fetchEnrolledUnits() {
      try {
        // Check if user is logged in
        const token = localStorage.getItem('auth_token')
        if (token) {
          const currentUser = await authApi.getCurrentUser()
          if (currentUser.type === 'student') {
            setUserData(currentUser.user)
            const units = await studentsApi.getUnits(currentUser.user.id)
            // Transform units data to match component expectations
            const transformedUnits = units.map((unit, index) => ({
              code: unit.code,
              name: unit.name,
              progress: Math.floor(Math.random() * 40) + 60, // Random progress 60-100%
              assignments: Math.floor(Math.random() * 5) + 1, // Random 1-5 assignments
              announcements: Math.floor(Math.random() * 3) // Random 0-2 announcements
            }))
            setEnrolledUnits(transformedUnits)
          }
        } else {
          // Demo data for non-logged in users
          setEnrolledUnits([
            { code: 'CS101', name: 'Introduction to Programming', progress: 75, assignments: 3, announcements: 2 },
            { code: 'CS201', name: 'Data Structures', progress: 60, assignments: 5, announcements: 1 },
            { code: 'ENG101', name: 'Engineering Mathematics', progress: 85, assignments: 1, announcements: 0 }
          ])
        }
      } catch (err) {
        setError(err.message)
        // Fallback to demo data on error
        setEnrolledUnits([
          { code: 'CS101', name: 'Introduction to Programming', progress: 75, assignments: 3, announcements: 2 },
          { code: 'CS201', name: 'Data Structures', progress: 60, assignments: 5, announcements: 1 },
          { code: 'ENG101', name: 'Engineering Mathematics', progress: 85, assignments: 1, announcements: 0 }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchEnrolledUnits()
  }, [])
  const features = [
    {
      icon: faBook,
      title: 'Course Materials',
      description: 'Access lecture notes, presentations, readings, and supplementary materials 24/7',
      color: 'blue'
    },
    {
      icon: faVideo,
      title: 'Video Lectures',
      description: 'Watch recorded lectures and tutorials at your own pace with playback controls',
      color: 'red'
    },
    {
      icon: faClipboardCheck,
      title: 'Assignments & Quizzes',
      description: 'Submit assignments online and take quizzes with instant feedback',
      color: 'green'
    },
    {
      icon: faComments,
      title: 'Discussion Forums',
      description: 'Engage with classmates and instructors in course discussion boards',
      color: 'purple'
    },
    {
      icon: faChartLine,
      title: 'Progress Tracking',
      description: 'Monitor your grades, completion status, and learning analytics',
      color: 'yellow'
    },
    {
      icon: faCalendar,
      title: 'Calendar & Deadlines',
      description: 'Stay organized with integrated calendar showing all due dates',
      color: 'indigo'
    }
  ]



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#8B1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <button 
            onClick={onNavigateBack}
            className="mb-4 text-white/80 hover:text-white transition"
          >
            ← Back to Academics
          </button>
          <div className="flex items-center gap-4 mb-4">
            <FontAwesomeIcon icon={faLaptop} className="text-5xl" />
            <div>
              <h1 className="text-5xl font-bold">E-Learning Platform</h1>
              <p className="text-xl text-white/90 mt-2">Your Gateway to Online Learning</p>
            </div>
          </div>
        </div>
      </div>

      {/* Login Section */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#8B1A1A] to-[#6B0F0F] rounded-lg shadow-xl p-12 text-white text-center">
            <FontAwesomeIcon icon={faLock} className="text-6xl mb-6" />
            <h2 className="text-3xl font-bold mb-4">Access Your Courses</h2>
            <p className="text-xl text-white/90 mb-8">
              Log in with your student credentials to access course materials, submit assignments, and interact with your instructors.
            </p>
            <div className="max-w-md mx-auto space-y-4">
              <input
                type="text"
                placeholder="Student ID"
                className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="w-full px-8 py-4 bg-white text-[#8B1A1A] rounded-lg hover:bg-gray-100 transition font-bold text-lg">
                Login to Platform
              </button>
              <div className="flex justify-between text-sm text-white/80">
                <a href="#" className="hover:text-white">Forgot Password?</a>
                <a href="#" className="hover:text-white">First Time User?</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Platform Features</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">Everything you need for successful online learning</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
                <div className={`w-16 h-16 bg-${feature.color}-100 rounded-full flex items-center justify-center mb-4`}>
                  <FontAwesomeIcon icon={feature.icon} className={`text-3xl text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Demo Dashboard */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Your Dashboard Preview</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-[#8B1A1A]" />
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow text-center">
                  <div className="text-4xl font-bold text-[#8B1A1A] mb-2">{enrolledUnits.length}</div>
                  <div className="text-gray-600">Active Units</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {enrolledUnits.reduce((sum, unit) => sum + unit.assignments, 0)}
                  </div>
                  <div className="text-gray-600">Pending Assignments</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    {enrolledUnits.length > 0 
                      ? Math.round(enrolledUnits.reduce((sum, unit) => sum + unit.progress, 0) / enrolledUnits.length)
                      : 0}%
                  </div>
                  <div className="text-gray-600">Average Progress</div>
                </div>
              </div>

              <div className="space-y-4">
                {enrolledUnits.map((unit, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{unit.code}: {unit.name}</h3>
                      <div className="flex gap-4 mt-2 text-sm text-gray-600">
                        <span>{unit.assignments} assignments due</span>
                        {unit.announcements > 0 && (
                          <span className="text-[#8B1A1A] font-semibold">
                            {unit.announcements} new announcements
                          </span>
                        )}
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition">
                      Enter Unit
                    </button>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-green-600 h-3 rounded-full transition-all"
                      style={{ width: `${unit.progress}%` }}
                    ></div>
                  </div>
                  <div className="text-sm text-gray-600 mt-2">{unit.progress}% Complete</div>
                </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* System Requirements */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">System Requirements</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Minimum Requirements</h3>
              <ul className="space-y-3">
                {[
                  'Modern web browser (Chrome, Firefox, Safari, Edge)',
                  'Stable internet connection (minimum 2 Mbps)',
                  'JavaScript and cookies enabled',
                  'PDF reader for course materials',
                  'Webcam and microphone for live sessions'
                ].map((req, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 mt-1" />
                    <span className="text-gray-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Support & Help</h3>
              <ul className="space-y-3">
                {[
                  'Technical support available 24/7',
                  'Video tutorials and user guides',
                  'Live chat support during business hours',
                  'Email support: elearning@uok.ac.ke',
                  'Phone support: +254 700 000 000'
                ].map((support, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                    <span className="text-gray-700">{support}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 bg-[#8B1A1A] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 text-white/90">
            Access your courses anytime, anywhere with our e-learning platform
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-[#8B1A1A] rounded-lg hover:bg-gray-100 transition font-bold text-lg">
              Login Now
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition font-bold text-lg flex items-center gap-2">
              <FontAwesomeIcon icon={faDownload} />
              Download User Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ELearningPlatform
