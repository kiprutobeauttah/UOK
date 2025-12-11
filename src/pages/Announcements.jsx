import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faCalendar, 
  faBullhorn,
  faExclamationCircle,
  faInfoCircle,
  faSpinner,
  faUser
} from '@fortawesome/free-solid-svg-icons'
import { announcementsApi } from '../services/api'

function Announcements({ onNavigateBack }) {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchAnnouncements() {
      try {
        const data = await announcementsApi.getAll()
        setAnnouncements(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchAnnouncements()
  }, [])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#8B1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <button 
            onClick={onNavigateBack}
            className="mb-4 text-white/80 hover:text-white transition"
          >
            ← Back to Home
          </button>
          <h1 className="text-5xl font-bold mb-4">Announcements</h1>
          <p className="text-xl text-white/90">Stay updated with important notices and announcements</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-[#8B1A1A]" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-600 mb-4">Failed to load announcements: {error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-[#8B1A1A] text-white px-6 py-2 rounded hover:bg-[#6B0F0F]"
            >
              Retry
            </button>
          </div>
        ) : announcements.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <FontAwesomeIcon icon={faBullhorn} className="text-4xl mb-4 text-gray-300" />
            <p>No announcements available at this time.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-[#8B1A1A]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#8B1A1A] rounded-full flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={faBullhorn} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{announcement.title}</h3>
                      {announcement.priority && (
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          announcement.priority === 'high' ? 'bg-red-100 text-red-700' :
                          announcement.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                          announcement.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {announcement.priority.toUpperCase()}
                        </span>
                      )}
                      {announcement.category && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                          {announcement.category}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <FontAwesomeIcon icon={faCalendar} />
                        {formatDate(announcement.published_at)}
                      </span>
                      {announcement.author_name && (
                        <span className="flex items-center gap-1">
                          <FontAwesomeIcon icon={faUser} />
                          {announcement.author_name}
                        </span>
                      )}
                      {announcement.target_audience && (
                        <span className="text-[#8B1A1A] font-medium">
                          Target: {announcement.target_audience}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600">{announcement.content}</p>
                    {announcement.expires_at && (
                      <div className="mt-3 text-sm text-orange-600 font-medium">
                        Expires: {formatDate(announcement.expires_at)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Announcements
