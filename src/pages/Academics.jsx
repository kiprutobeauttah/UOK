import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faGraduationCap,
  faBook,
  faFlask,
  faBuilding,
  faUsers,
  faChalkboardTeacher,
  faUserGraduate,
  faAward,
  faCertificate,
  faCalendar,
  faFileAlt,
  faLaptop
} from '@fortawesome/free-solid-svg-icons'

function Academics({ onBack }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#8B1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <button 
            onClick={onBack}
            className="mb-4 text-white/80 hover:text-white transition"
          >
            ← Back to Home
          </button>
          <h1 className="text-5xl font-bold mb-4">Academics</h1>
          <p className="text-xl text-white/90">Comprehensive Programs for Academic Excellence</p>
        </div>
      </div>

      {/* Academic Overview */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Programs</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              University of Kenya offers a wide range of undergraduate, graduate, and doctoral programs 
              designed to meet the evolving needs of students and industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition border-t-4 border-[#8B1A1A]">
              <FontAwesomeIcon icon={faUserGraduate} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">Undergraduate</h3>
              <p className="text-gray-600 mb-4">
                Bachelor's degree programs across various disciplines with flexible learning options.
              </p>
              <ul className="text-gray-700 space-y-2 mb-4">
                <li>• 4-year degree programs</li>
                <li>• Industry-relevant curriculum</li>
                <li>• Internship opportunities</li>
                <li>• Modern facilities</li>
              </ul>
              <button className="text-[#8B1A1A] font-semibold hover:underline">View Programs →</button>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition border-t-4 border-[#8B1A1A]">
              <FontAwesomeIcon icon={faGraduationCap} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">Postgraduate</h3>
              <p className="text-gray-600 mb-4">
                Master's programs for advanced study and professional development.
              </p>
              <ul className="text-gray-700 space-y-2 mb-4">
                <li>• 1-2 year programs</li>
                <li>• Research-focused</li>
                <li>• Expert supervision</li>
                <li>• Flexible schedules</li>
              </ul>
              <button className="text-[#8B1A1A] font-semibold hover:underline">View Programs →</button>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition border-t-4 border-[#8B1A1A]">
              <FontAwesomeIcon icon={faAward} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">Doctoral</h3>
              <p className="text-gray-600 mb-4">
                PhD programs for cutting-edge research and academic leadership.
              </p>
              <ul className="text-gray-700 space-y-2 mb-4">
                <li>• 3-5 year programs</li>
                <li>• Original research</li>
                <li>• Publication support</li>
                <li>• Funding opportunities</li>
              </ul>
              <button className="text-[#8B1A1A] font-semibold hover:underline">View Programs →</button>
            </div>
          </div>
        </div>
      </div>

      {/* Schools */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Schools</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: faChalkboardTeacher, name: 'School of Education', programs: 10, students: 2100 },
              { icon: faLaptop, name: 'School of Computing', programs: 8, students: 2800 },
              { icon: faUserGraduate, name: 'School of Engineering', programs: 9, students: 2400 },
              { icon: faBook, name: 'School of Law', programs: 6, students: 1500 },
              { icon: faFlask, name: 'School of Nursing', programs: 7, students: 1800 }
            ].map((school, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                <FontAwesomeIcon icon={school.icon} className="text-4xl text-[#8B1A1A] mb-4" />
                <h3 className="text-xl font-bold mb-3">{school.name}</h3>
                <div className="flex justify-between text-gray-600 text-sm mb-4">
                  <span>{school.programs} Programs</span>
                  <span>{school.students} Students</span>
                </div>
                <button className="text-[#8B1A1A] font-semibold hover:underline text-sm">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Academic Resources */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Resources</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <FontAwesomeIcon icon={faCalendar} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">Academic Calendar</h3>
              <p className="text-gray-600 mb-4">
                Stay updated with important dates, semester schedules, examination periods, and holidays.
              </p>
              <button className="text-[#8B1A1A] font-semibold hover:underline">Download Calendar →</button>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <FontAwesomeIcon icon={faFileAlt} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">Unit Catalog</h3>
              <p className="text-gray-600 mb-4">
                Browse our comprehensive catalog of units, prerequisites, and program requirements.
              </p>
              <button className="text-[#8B1A1A] font-semibold hover:underline">View Catalog →</button>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <FontAwesomeIcon icon={faCertificate} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">Academic Policies</h3>
              <p className="text-gray-600 mb-4">
                Review university policies on grading, attendance, academic integrity, and student conduct.
              </p>
              <button className="text-[#8B1A1A] font-semibold hover:underline">Read Policies →</button>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <FontAwesomeIcon icon={faLaptop} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-3">E-Learning Platform</h3>
              <p className="text-gray-600 mb-4">
                Access online courses, lecture materials, assignments, and collaborate with peers.
              </p>
              <button className="text-[#8B1A1A] font-semibold hover:underline">Access Platform →</button>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Support */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Support Services</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">We provide comprehensive support to ensure your academic success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-xl font-bold mb-3">Academic Advising</h3>
              <p className="text-gray-600">
                Get guidance on course selection, degree planning, and career pathways.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-xl font-bold mb-3">Tutoring Services</h3>
              <p className="text-gray-600">
                Free peer tutoring and study groups for challenging courses.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-xl font-bold mb-3">Writing Center</h3>
              <p className="text-gray-600">
                Improve your writing skills with one-on-one consultations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-[#8B1A1A] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Academic Journey?</h2>
          <p className="text-xl mb-8 text-white/90">
            Explore our programs and find the perfect fit for your career goals.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-[#8B1A1A] rounded-lg hover:bg-gray-100 transition font-bold text-lg">
              Apply Now
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition font-bold text-lg">
              Request Information
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Academics
