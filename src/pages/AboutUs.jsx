import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faGraduationCap,
  faEye,
  faBullseye,
  faAward,
  faUsers,
  faBook,
  faFlask,
  faGlobe,
  faHandshake,
  faLightbulb,
  faHeart,
  faBalanceScale
} from '@fortawesome/free-solid-svg-icons'

function AboutUs({ onBack }) {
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
          <h1 className="text-5xl font-bold mb-4">About University of Kenya</h1>
          <p className="text-xl text-white/90">Excellence in Education Since 1970</p>
        </div>
      </div>

      {/* Introduction */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                The University of Kenya was established in 1970 with a vision to become a center of academic 
                excellence in East Africa. Over the past five decades, we have grown from a small college with 
                just 200 students to a comprehensive university serving over 15,000 students from across Kenya 
                and beyond.
              </p>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                Our journey has been marked by continuous innovation, expansion of academic programs, and a 
                steadfast commitment to producing graduates who are not only academically competent but also 
                socially responsible and globally competitive.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Today, UoK stands as a beacon of higher learning, contributing significantly to national 
                development through cutting-edge research, community engagement, and the production of skilled 
                professionals who are making a difference in various sectors of the economy.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F] p-8 rounded-lg text-white">
              <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faGraduationCap} className="text-2xl" />
                  <div>
                    <div className="font-bold">Established</div>
                    <div className="text-white/90">1970</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faUsers} className="text-2xl" />
                  <div>
                    <div className="font-bold">Students</div>
                    <div className="text-white/90">15,000+ Enrolled</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faBook} className="text-2xl" />
                  <div>
                    <div className="font-bold">Programs</div>
                    <div className="text-white/90">50+ Degree Programs</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faFlask} className="text-2xl" />
                  <div>
                    <div className="font-bold">Research Centers</div>
                    <div className="text-white/90">12 Specialized Centers</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faGlobe} className="text-2xl" />
                  <div>
                    <div className="font-bold">International Partners</div>
                    <div className="text-white/90">30+ Universities Worldwide</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-[#8B1A1A] rounded-full flex items-center justify-center mb-6">
                <FontAwesomeIcon icon={faEye} className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To be a world-class university of choice, renowned for academic excellence, innovation, 
                and transformative impact on society through quality education, research, and community service.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-[#8B1A1A] rounded-full flex items-center justify-center mb-6">
                <FontAwesomeIcon icon={faBullseye} className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To provide accessible, quality, and relevant education; promote research and innovation; 
                and engage in community service for sustainable development and the betterment of humanity.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faAward} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for the highest standards in teaching, research, and service delivery.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faBalanceScale} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Integrity</h3>
              <p className="text-gray-600">
                We uphold honesty, transparency, and ethical conduct in all our operations.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faLightbulb} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Innovation</h3>
              <p className="text-gray-600">
                We embrace creativity and new ideas to solve contemporary challenges.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faHandshake} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Collaboration</h3>
              <p className="text-gray-600">
                We foster teamwork and partnerships for mutual benefit and shared success.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faHeart} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Social Responsibility</h3>
              <p className="text-gray-600">
                We are committed to serving our community and contributing to societal development.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-[#8B1A1A] rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faUsers} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Inclusivity</h3>
              <p className="text-gray-600">
                We celebrate diversity and ensure equal opportunities for all members of our community.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">University Leadership</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">Meet the dedicated team leading UoK to greater heights</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Prof. James Mwangi', title: 'Vice Chancellor', dept: 'Office of the VC' },
              { name: 'Prof. Sarah Kimani', title: 'Deputy Vice Chancellor (Academic)', dept: 'Academic Affairs' },
              { name: 'Dr. Peter Ochieng', title: 'Deputy Vice Chancellor (Administration)', dept: 'Administration' }
            ].map((leader, i) => (
              <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="h-64 bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F] flex items-center justify-center">
                  <FontAwesomeIcon icon={faUsers} className="text-8xl text-white/30" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                  <div className="text-[#8B1A1A] font-semibold mb-1">{leader.title}</div>
                  <div className="text-gray-600 text-sm">{leader.dept}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-[#8B1A1A] mb-2">50,000+</div>
              <div className="text-gray-700 font-medium">Alumni Worldwide</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-[#8B1A1A] mb-2">200+</div>
              <div className="text-gray-700 font-medium">Research Publications</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-[#8B1A1A] mb-2">15+</div>
              <div className="text-gray-700 font-medium">International Awards</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-[#8B1A1A] mb-2">98%</div>
              <div className="text-gray-700 font-medium">Graduate Employment Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-[#8B1A1A] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Join the UoK Family</h2>
          <p className="text-xl mb-8 text-white/90">
            Be part of a community that values excellence, innovation, and social responsibility.
          </p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={onBack}
              className="px-8 py-4 bg-white text-[#8B1A1A] rounded-lg hover:bg-gray-100 transition font-bold text-lg"
            >
              Apply Now
            </button>
            <button 
              onClick={onBack}
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition font-bold text-lg"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
