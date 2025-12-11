import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faFlask,
  faMicroscope,
  faLightbulb,
  faBook,
  faUsers,
  faAward,
  faGlobe,
  faFileAlt,
  faChartLine,
  faBullseye
} from '@fortawesome/free-solid-svg-icons'

function Research({ onBack }) {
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
          <h1 className="text-5xl font-bold mb-4">Research & Innovation</h1>
          <p className="text-xl text-white/90">Advancing Knowledge, Transforming Lives</p>
        </div>
      </div>

      {/* Research Overview */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Research Focus</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              At University of Kenya, we are committed to conducting cutting-edge research that addresses 
              local and global challenges while contributing to the advancement of knowledge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <FontAwesomeIcon icon={faBullseye} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-4">Research Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To promote and support high-quality research that generates new knowledge, fosters innovation, 
                and contributes to sustainable development and societal transformation.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <FontAwesomeIcon icon={faLightbulb} className="text-4xl text-[#8B1A1A] mb-4" />
              <h3 className="text-2xl font-bold mb-4">Innovation Hub</h3>
              <p className="text-gray-700 leading-relaxed">
                Our innovation hub provides resources, mentorship, and funding to support researchers and 
                students in translating their ideas into practical solutions and commercial ventures.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Research Centers */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Research Centers & Institutes</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                icon: faFlask, 
                name: 'Center for Biotechnology Research', 
                focus: 'Genetic engineering, drug development, and agricultural biotechnology'
              },
              { 
                icon: faMicroscope, 
                name: 'Institute of Health Sciences', 
                focus: 'Public health, disease prevention, and medical research'
              },
              { 
                icon: faLightbulb, 
                name: 'Innovation & Technology Center', 
                focus: 'AI, machine learning, IoT, and software development'
              },
              { 
                icon: faGlobe, 
                name: 'Climate Change Research Institute', 
                focus: 'Environmental sustainability and climate adaptation'
              },
              { 
                icon: faUsers, 
                name: 'Social Sciences Research Center', 
                focus: 'Policy analysis, governance, and community development'
              },
              { 
                icon: faBook, 
                name: 'Center for Educational Research', 
                focus: 'Pedagogy, curriculum development, and learning technologies'
              }
            ].map((center, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                <FontAwesomeIcon icon={center.icon} className="text-4xl text-[#8B1A1A] mb-4" />
                <h3 className="text-xl font-bold mb-3">{center.name}</h3>
                <p className="text-gray-600 text-sm">{center.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Research Areas */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Research Areas</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Health & Medicine',
              'Agriculture & Food Security',
              'Climate Change & Environment',
              'Information & Communication Technology',
              'Energy & Renewable Resources',
              'Education & Learning Sciences',
              'Business & Economics',
              'Governance & Public Policy'
            ].map((area, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-lg flex items-center gap-4 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-[#8B1A1A] rounded-full flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faFlask} className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{area}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Research Statistics */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Research Impact</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faFileAlt} className="text-4xl text-[#8B1A1A] mb-4" />
              <div className="text-4xl font-bold text-[#8B1A1A] mb-2">250+</div>
              <div className="text-gray-700 font-medium">Publications (2024)</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faUsers} className="text-4xl text-[#8B1A1A] mb-4" />
              <div className="text-4xl font-bold text-[#8B1A1A] mb-2">120+</div>
              <div className="text-gray-700 font-medium">Active Researchers</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faAward} className="text-4xl text-[#8B1A1A] mb-4" />
              <div className="text-4xl font-bold text-[#8B1A1A] mb-2">45+</div>
              <div className="text-gray-700 font-medium">Research Grants</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faGlobe} className="text-4xl text-[#8B1A1A] mb-4" />
              <div className="text-4xl font-bold text-[#8B1A1A] mb-2">30+</div>
              <div className="text-gray-700 font-medium">International Collaborations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Publications */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Recent Publications</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto"></div>
          </div>

          <div className="space-y-6">
            {[
              {
                title: 'Machine Learning Applications in Agricultural Pest Detection',
                authors: 'Dr. Jane Wanjiru, Prof. Michael Omondi',
                journal: 'Journal of Agricultural Technology',
                year: '2024'
              },
              {
                title: 'Climate Change Adaptation Strategies in East Africa',
                authors: 'Prof. David Kamau, Dr. Sarah Njeri',
                journal: 'Environmental Science & Policy',
                year: '2024'
              },
              {
                title: 'Blockchain Technology for Supply Chain Management in Kenya',
                authors: 'Dr. Peter Mwangi, Dr. Lucy Akinyi',
                journal: 'International Journal of Information Management',
                year: '2024'
              }
            ].map((pub, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{pub.title}</h3>
                <p className="text-gray-600 mb-2">{pub.authors}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faBook} />
                    {pub.journal}
                  </span>
                  <span>{pub.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Research Opportunities */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Research Opportunities</h2>
            <div className="w-24 h-1 bg-[#8B1A1A] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">Join our research community and make an impact</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faUsers} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-xl font-bold mb-3">Research Assistantships</h3>
              <p className="text-gray-600 mb-4">
                Work alongside experienced researchers on cutting-edge projects while pursuing your degree.
              </p>
              <button className="text-[#8B1A1A] font-semibold hover:underline">Learn More →</button>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faAward} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-xl font-bold mb-3">Research Grants</h3>
              <p className="text-gray-600 mb-4">
                Apply for internal and external funding to support your research initiatives and projects.
              </p>
              <button className="text-[#8B1A1A] font-semibold hover:underline">Apply Now →</button>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <FontAwesomeIcon icon={faGlobe} className="text-5xl text-[#8B1A1A] mb-4" />
              <h3 className="text-xl font-bold mb-3">Collaborations</h3>
              <p className="text-gray-600 mb-4">
                Partner with international institutions and industry leaders on collaborative research.
              </p>
              <button className="text-[#8B1A1A] font-semibold hover:underline">Explore →</button>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-[#8B1A1A] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Be Part of Our Research Community</h2>
          <p className="text-xl mb-8 text-white/90">
            Whether you're a student, researcher, or industry partner, there's a place for you in our research ecosystem.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-[#8B1A1A] rounded-lg hover:bg-gray-100 transition font-bold text-lg">
              Get Involved
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition font-bold text-lg">
              Contact Research Office
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Research