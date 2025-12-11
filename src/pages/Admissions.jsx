import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faGraduationCap,
  faFileAlt,
  faCheckCircle,
  faCalendarAlt,
  faMoneyBillWave,
  faUserGraduate,
  faClipboardList,
  faDownload,
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
  faClock,
  faInfoCircle,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons'

function Admissions({ onBack, onApply }) {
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
          <h1 className="text-5xl font-bold mb-4">Admissions</h1>
          <p className="text-xl text-white/90">Join the University of Kenya Family</p>
        </div>
      </div>

      {/* Quick Apply Banner */}
      <div className="bg-white border-b-4 border-[#8B1A1A] py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to Apply?</h2>
              <p className="text-gray-600">Start your journey to academic excellence today</p>
            </div>
            <button 
              onClick={onApply}
              className="px-8 py-4 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-bold text-lg flex items-center gap-2"
            >
              Apply Online Now
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>
      </div>

      {/* Application Timeline */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Application Timeline 2025/2026</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faCalendarAlt} className="text-2xl text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Applications Open</h3>
              <p className="text-[#8B1A1A] font-semibold mb-2">January 15, 2025</p>
              <p className="text-gray-600 text-sm">Submit your application online</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faClock} className="text-2xl text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Application Deadline</h3>
              <p className="text-[#8B1A1A] font-semibold mb-2">March 31, 2025</p>
              <p className="text-gray-600 text-sm">Last day to submit applications</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faCheckCircle} className="text-2xl text-yellow-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Admission Letters</h3>
              <p className="text-[#8B1A1A] font-semibold mb-2">May 15, 2025</p>
              <p className="text-gray-600 text-sm">Successful applicants notified</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faGraduationCap} className="text-2xl text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Semester Begins</h3>
              <p className="text-[#8B1A1A] font-semibold mb-2">September 1, 2025</p>
              <p className="text-gray-600 text-sm">Classes commence</p>
            </div>
          </div>
        </div>
      </div>

      {/* Admission Requirements */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Admission Requirements</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Undergraduate */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#8B1A1A] rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faUserGraduate} className="text-xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Undergraduate Programs</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">KCSE Certificate with minimum mean grade of C+ (Plus)</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">Minimum grade C+ in English or Kiswahili</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">Minimum grade C+ in Mathematics (for science programs)</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">Relevant subject combinations for specific programs</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">Diploma holders with Credit pass may apply for relevant degree programs</span>
                </li>
              </ul>
            </div>

            {/* Postgraduate */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#8B1A1A] rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faGraduationCap} className="text-xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Postgraduate Programs</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">Bachelor's degree from a recognized university</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">Minimum Second Class (Upper Division) for Masters programs</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">Master's degree for PhD programs</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">Research proposal (for research-based programs)</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A] mt-1" />
                  <span className="text-gray-700">Two academic references</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Application Process */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How to Apply</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">Follow these simple steps to complete your application</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Create Account',
                description: 'Register on our online application portal with your email and create a secure password.',
                icon: faUserGraduate
              },
              {
                step: '2',
                title: 'Fill Application Form',
                description: 'Complete the online application form with your personal details, academic history, and program choice.',
                icon: faClipboardList
              },
              {
                step: '3',
                title: 'Upload Documents',
                description: 'Upload scanned copies of your certificates, ID, passport photo, and other required documents.',
                icon: faFileAlt
              },
              {
                step: '4',
                title: 'Pay Application Fee',
                description: 'Pay the non-refundable application fee of KES 2,000 via M-Pesa or bank transfer.',
                icon: faMoneyBillWave
              },
              {
                step: '5',
                title: 'Submit Application',
                description: 'Review your application carefully and submit. You will receive a confirmation email.',
                icon: faCheckCircle
              },
              {
                step: '6',
                title: 'Track Status',
                description: 'Log in to your portal to track your application status and receive admission updates.',
                icon: faInfoCircle
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-lg relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#8B1A1A] rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {item.step}
                </div>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 mt-4">
                  <FontAwesomeIcon icon={item.icon} className="text-3xl text-[#8B1A1A]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{item.title}</h3>
                <p className="text-gray-600 text-center">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button 
              onClick={onApply}
              className="px-10 py-4 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-bold text-lg"
            >
              Start Your Application
            </button>
          </div>
        </div>
      </div>

      {/* Required Documents */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Required Documents</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">All Applicants</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A]" />
                  Copy of National ID or Passport
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A]" />
                  Recent passport-size photograph
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A]" />
                  Birth certificate
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A]" />
                  KCSE/KCPE certificates
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Additional Documents</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A]" />
                  Diploma/Degree certificates (if applicable)
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A]" />
                  Academic transcripts
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A]" />
                  Recommendation letters (postgraduate)
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A]" />
                  Research proposal (PhD applicants)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Fee Structure */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Fee Structure</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600">Estimated annual tuition fees (subject to change)</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faMoneyBillWave} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-xl font-bold mb-2">Undergraduate</h3>
              <div className="text-3xl font-bold text-[#8B1A1A] mb-2">KES 120,000</div>
              <p className="text-gray-600 text-sm">Per academic year</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faMoneyBillWave} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-xl font-bold mb-2">Masters</h3>
              <div className="text-3xl font-bold text-[#8B1A1A] mb-2">KES 180,000</div>
              <p className="text-gray-600 text-sm">Per academic year</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faMoneyBillWave} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-xl font-bold mb-2">PhD</h3>
              <div className="text-3xl font-bold text-[#8B1A1A] mb-2">KES 250,000</div>
              <p className="text-gray-600 text-sm">Per academic year</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <button className="px-6 py-3 bg-white border-2 border-[#8B1A1A] text-[#8B1A1A] rounded-lg hover:bg-[#8B1A1A] hover:text-white transition font-semibold flex items-center gap-2 mx-auto">
              <FontAwesomeIcon icon={faDownload} />
              Download Full Fee Structure
            </button>
          </div>
        </div>
      </div>

      {/* Contact Admissions */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#8B1A1A] text-white rounded-lg p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Need Help with Your Application?</h2>
              <p className="text-xl text-white/90">Our admissions team is here to assist you</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faPhone} className="text-2xl" />
                </div>
                <h3 className="font-bold mb-2">Call Us</h3>
                <p className="text-white/90">+254 700 000 000</p>
                <p className="text-white/90">Mon-Fri: 8AM - 5PM</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faEnvelope} className="text-2xl" />
                </div>
                <h3 className="font-bold mb-2">Email Us</h3>
                <p className="text-white/90">admissions@uok.ac.ke</p>
                <p className="text-white/90">Response within 24 hours</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-2xl" />
                </div>
                <h3 className="font-bold mb-2">Visit Us</h3>
                <p className="text-white/90">Admissions Office</p>
                <p className="text-white/90">Main Campus, Nairobi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Admissions
