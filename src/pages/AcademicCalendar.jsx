import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faCalendarAlt,
  faGraduationCap,
  faBookOpen,
  faClipboardCheck,
  faUmbrellaBeach,
  faClock,
  faDownload,
  faInfoCircle,
  faBell,
  faSpinner
} from '@fortawesome/free-solid-svg-icons'
import { calendarApi } from '../services/api'

function AcademicCalendar({ onNavigateBack }) {
  const currentYear = '2025/2026'
  const [calendarEvents, setCalendarEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchCalendarEvents() {
      try {
        const data = await calendarApi.getAll()
        setCalendarEvents(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCalendarEvents()
  }, [])

  // Transform database events into semester structure
  const organizeBySemester = (events) => {
    const semesters = {
      'Semester 1': { name: 'Semester 1', period: 'September - December 2025', headerColor: 'bg-blue-600', events: [] },
      'Semester 2': { name: 'Semester 2', period: 'January - April 2026', headerColor: 'bg-green-600', events: [] },
      'Semester 3': { name: 'Semester 3', period: 'May - August 2026', headerColor: 'bg-purple-600', events: [] }
    }

    events.forEach(event => {
      const semester = event.semester || 'General'
      if (semesters[semester]) {
        semesters[semester].events.push({
          date: formatEventDate(event.start_date, event.end_date),
          title: event.title,
          type: event.event_type || 'general'
        })
      }
    })

    return Object.values(semesters).filter(sem => sem.events.length > 0)
  }

  const formatEventDate = (startDate, endDate) => {
    const start = new Date(startDate)
    const end = endDate ? new Date(endDate) : null
    
    const options = { month: 'short', day: 'numeric', year: 'numeric' }
    
    if (end && start.getTime() !== end.getTime()) {
      return `${start.toLocaleDateString('en-US', options)} - ${end.toLocaleDateString('en-US', options)}`
    }
    return start.toLocaleDateString('en-US', options)
  }

  const semesters = organizeBySemester(calendarEvents)
  // Extract important dates and holidays from calendar events
  const importantDates = calendarEvents
    .filter(event => ['application', 'admission', 'academic', 'graduation'].includes(event.event_type))
    .map(event => ({
      date: formatEventDate(event.start_date, event.end_date),
      title: event.title,
      icon: getIconForEventType(event.event_type),
      bgColor: getBgColorForEventType(event.event_type),
      textColor: getTextColorForEventType(event.event_type)
    }))

  const publicHolidays = calendarEvents
    .filter(event => event.event_type === 'holiday')
    .map(event => ({
      date: new Date(event.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      title: event.title
    }))

  const getIconForEventType = (type) => {
    switch(type) {
      case 'application': return faBookOpen
      case 'admission': return faBell
      case 'academic': return faGraduationCap
      case 'graduation': return faGraduationCap
      default: return faCalendarAlt
    }
  }

  const getBgColorForEventType = (type) => {
    switch(type) {
      case 'application': return 'bg-blue-100'
      case 'admission': return 'bg-green-100'
      case 'academic': return 'bg-purple-100'
      case 'graduation': return 'bg-yellow-100'
      default: return 'bg-gray-100'
    }
  }

  const getTextColorForEventType = (type) => {
    switch(type) {
      case 'application': return 'text-blue-600'
      case 'admission': return 'text-green-600'
      case 'academic': return 'text-purple-600'
      case 'graduation': return 'text-yellow-600'
      default: return 'text-gray-600'
    }
  }

  const getEventIcon = (type) => {
    switch(type) {
      case 'registration': return faClipboardCheck
      case 'classes': return faBookOpen
      case 'exam': return faGraduationCap
      case 'holiday': return faUmbrellaBeach
      case 'break': return faClock
      default: return faCalendarAlt
    }
  }

  const getEventColor = (type) => {
    switch(type) {
      case 'registration': return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'classes': return 'bg-green-100 text-green-800 border-green-300'
      case 'exam': return 'bg-red-100 text-red-800 border-red-300'
      case 'holiday': return 'bg-purple-100 text-purple-800 border-purple-300'
      case 'break': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#8B1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <button 
            onClick={onNavigateBack}
            className="mb-4 text-white/80 hover:text-white transition"
          >
            ← Back to Home
          </button>
          <div className="flex items-center gap-4 mb-4">
            <FontAwesomeIcon icon={faCalendarAlt} className="text-5xl" />
            <div>
              <h1 className="text-5xl font-bold">Academic Calendar</h1>
              <p className="text-xl text-white/90 mt-2">Academic Year {currentYear}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white border-b shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-6 py-3 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-semibold flex items-center gap-2">
              <FontAwesomeIcon icon={faDownload} />
              Download PDF Calendar
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold flex items-center gap-2">
              <FontAwesomeIcon icon={faDownload} />
              Add to Google Calendar
            </button>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold flex items-center gap-2">
              <FontAwesomeIcon icon={faBell} />
              Subscribe to Updates
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-[#8B1A1A]" />
        </div>
      ) : error ? (
        <div className="text-center py-20">
          <p className="text-red-600 mb-4">Failed to load calendar: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-[#8B1A1A] text-white px-6 py-2 rounded hover:bg-[#6B0F0F]"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          {/* Important Dates Overview */}
          <div className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Important Dates</h2>
                <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
              </div>
              {importantDates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {importantDates.map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition">
                <div className={`w-16 h-16 ${item.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <FontAwesomeIcon icon={item.icon} className={`text-2xl ${item.textColor}`} />
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-[#8B1A1A] font-semibold mb-2">{item.date}</p>
              </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <FontAwesomeIcon icon={faCalendarAlt} className="text-4xl mb-4 text-gray-300" />
                  <p>No important dates available at this time.</p>
                </div>
              )}
            </div>
          </div>

          {/* Semester Breakdown */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Semester Schedule</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>
          {semesters.length > 0 ? (
            <div className="space-y-8">
              {semesters.map((semester, i) => (
              <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className={`${semester.headerColor} text-white px-6 py-4`}>
                  <h3 className="text-2xl font-bold">{semester.name}</h3>
                  <p className="text-white/90">{semester.period}</p>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {semester.events.map((event, j) => (
                      <div key={j} className={`flex items-start gap-4 p-4 rounded-lg border-2 ${getEventColor(event.type)}`}>
                        <div className="flex-shrink-0 mt-1">
                          <FontAwesomeIcon icon={getEventIcon(event.type)} className="text-xl" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold">{event.title}</h4>
                          <p className="text-sm opacity-80">{event.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <FontAwesomeIcon icon={faCalendarAlt} className="text-4xl mb-4 text-gray-300" />
              <p>No semester schedule available at this time.</p>
            </div>
          )}
        </div>
      </div>

      {/* Public Holidays */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Public Holidays 2025/2026</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">University closed on these dates</p>
          </div>
          {publicHolidays.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {publicHolidays.map((holiday, i) => (
              <div key={i} className="bg-purple-50 border-2 border-purple-200 p-4 rounded-lg text-center hover:shadow-lg transition">
                <FontAwesomeIcon icon={faUmbrellaBeach} className="text-2xl text-purple-600 mb-2" />
                <p className="font-bold text-gray-900">{holiday.title}</p>
                <p className="text-sm text-purple-600 font-semibold">{holiday.date}</p>
              </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <FontAwesomeIcon icon={faUmbrellaBeach} className="text-4xl mb-4 text-gray-300" />
              <p>No public holidays information available at this time.</p>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gray-50 rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Calendar Legend</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 border-2 border-blue-300 rounded"></div>
                <span className="text-sm font-medium">Registration</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 border-2 border-green-300 rounded"></div>
                <span className="text-sm font-medium">Classes</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-100 border-2 border-red-300 rounded"></div>
                <span className="text-sm font-medium">Exams</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-100 border-2 border-purple-300 rounded"></div>
                <span className="text-sm font-medium">Holidays</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-100 border-2 border-yellow-300 rounded"></div>
                <span className="text-sm font-medium">Breaks</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Important Notes */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-8 rounded-lg shadow-lg">
            <div className="flex items-start gap-4">
              <FontAwesomeIcon icon={faInfoCircle} className="text-3xl text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Important Notes</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• All dates are subject to change. Students will be notified of any modifications via email and student portal.</li>
                  <li>• Registration must be completed within the specified dates to avoid late registration fees.</li>
                  <li>• Examination dates are final and cannot be rescheduled except in cases of documented emergencies.</li>
                  <li>• Students are expected to attend all classes unless officially excused by the Dean of Students.</li>
                  <li>• Mid-semester breaks do not include weekends. Classes resume on the Monday following the break.</li>
                  <li>• Final grades will be released within two weeks after the end of semester exams.</li>
                  <li>• Graduation ceremonies are typically held in December for the academic year.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#8B1A1A] text-white rounded-lg p-12 text-center shadow-xl">
            <h3 className="text-3xl font-bold mb-4">Questions About the Academic Calendar?</h3>
            <p className="text-xl text-white/90 mb-8">Contact the Academic Registrar's Office for more information</p>
            <div className="flex flex-wrap gap-6 justify-center">
              <div>
                <p className="font-semibold mb-1">Email</p>
                <p className="text-white/90">registrar@uok.ac.ke</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Phone</p>
                <p className="text-white/90">+254 700 000 000</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Office Hours</p>
                <p className="text-white/90">Mon-Fri: 8:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
        </>
      )}
    </div>
  )
}

export default AcademicCalendar
