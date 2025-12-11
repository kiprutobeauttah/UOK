import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faUsers, 
  faFutbol, 
  faMusic, 
  faTheaterMasks,
  faUtensils,
  faBed,
  faHeartbeat,
  faBook
} from '@fortawesome/free-solid-svg-icons'

function CampusLife({ onNavigateBack }) {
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
          <h1 className="text-5xl font-bold mb-4">Campus Life</h1>
          <p className="text-xl text-white/90">Experience vibrant student life at University of Kenya</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <FontAwesomeIcon icon={faUsers} className="text-5xl text-[#8B1A1A] mb-4" />
            <h3 className="text-xl font-bold mb-2">Student Clubs</h3>
            <p className="text-gray-600">Join over 50+ student organizations and clubs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <FontAwesomeIcon icon={faFutbol} className="text-5xl text-[#8B1A1A] mb-4" />
            <h3 className="text-xl font-bold mb-2">Sports & Recreation</h3>
            <p className="text-gray-600">State-of-the-art sports facilities and teams</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <FontAwesomeIcon icon={faMusic} className="text-5xl text-[#8B1A1A] mb-4" />
            <h3 className="text-xl font-bold mb-2">Arts & Culture</h3>
            <p className="text-gray-600">Music, drama, and cultural events year-round</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <FontAwesomeIcon icon={faUtensils} className="text-5xl text-[#8B1A1A] mb-4" />
            <h3 className="text-xl font-bold mb-2">Dining Services</h3>
            <p className="text-gray-600">Multiple cafeterias with diverse cuisine options</p>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Campus Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow">
              <FontAwesomeIcon icon={faBed} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">Accommodation</h3>
              <p className="text-gray-600">Modern hostels with comfortable living spaces for students</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <FontAwesomeIcon icon={faHeartbeat} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">Health Services</h3>
              <p className="text-gray-600">24/7 medical center with qualified healthcare professionals</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CampusLife
