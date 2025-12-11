import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faFlask, 
  faBuilding, 
  faUsers,
  faChalkboardTeacher,
  faBook,
  faUserGraduate,
  faLaptop,
  faHeartbeat,
  faGavel,
  faCamera,
  faClock,
  faMoneyBillWave,
  faCheckCircle,
  faBriefcase,
  faGraduationCap,
  faChevronDown,
  faChevronUp,
  faDownload,
  faInfoCircle,
  faSpinner
} from '@fortawesome/free-solid-svg-icons'
import { programsApi } from '../services/api'

function Programs({ onNavigateBack }) {
  const [expandedProgram, setExpandedProgram] = useState(null)
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [programs, setPrograms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchPrograms() {
      try {
        const data = await programsApi.getAll()
        // Transform database data to match component expectations
        const transformedPrograms = data.map(program => ({
          id: program.id,
          icon: getIconForProgram(program.name),
          title: program.name,
          faculty: program.department,
          duration: program.duration,
          level: getLevelFromDegreeType(program.degree_type),
          tuition: getTuitionForProgram(program.degree_type),
          description: program.description,
          requirements: program.requirements ? program.requirements.split(', ') : [],
          careers: getCareersForProgram(program.name),
          units: getUnitsForProgram(program.name)
        }))
        setPrograms(transformedPrograms)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchPrograms()
  }, [])

  // Helper functions to transform database data
  const getIconForProgram = (name) => {
    if (name.toLowerCase().includes('computer') || name.toLowerCase().includes('information')) return faLaptop
    if (name.toLowerCase().includes('nursing')) return faHeartbeat
    if (name.toLowerCase().includes('engineering')) return faUserGraduate
    if (name.toLowerCase().includes('law')) return faGavel
    if (name.toLowerCase().includes('education')) return faChalkboardTeacher
    return faBook
  }

  const getLevelFromDegreeType = (degreeType) => {
    if (degreeType?.toLowerCase().includes('bachelor')) return 'undergraduate'
    if (degreeType?.toLowerCase().includes('master')) return 'postgraduate'
    if (degreeType?.toLowerCase().includes('phd') || degreeType?.toLowerCase().includes('doctoral')) return 'doctoral'
    return 'undergraduate'
  }

  const getTuitionForProgram = (degreeType) => {
    if (degreeType?.toLowerCase().includes('bachelor')) return 'KES 150,000/year'
    if (degreeType?.toLowerCase().includes('master')) return 'KES 180,000/year'
    if (degreeType?.toLowerCase().includes('phd') || degreeType?.toLowerCase().includes('doctoral')) return 'KES 250,000/year'
    return 'Contact for fees'
  }

  const getCareersForProgram = (name) => {
    if (name.toLowerCase().includes('computer science')) {
      return ['Software Developer', 'Data Scientist', 'Systems Analyst', 'IT Consultant', 'Cybersecurity Specialist']
    }
    if (name.toLowerCase().includes('information technology')) {
      return ['IT Manager', 'Network Administrator', 'Systems Engineer', 'Cloud Architect', 'IT Security Analyst']
    }
    if (name.toLowerCase().includes('nursing')) {
      return ['Registered Nurse', 'Clinical Nurse Specialist', 'Nurse Educator', 'Public Health Nurse', 'Nurse Administrator']
    }
    if (name.toLowerCase().includes('engineering')) {
      return ['Civil Engineer', 'Structural Engineer', 'Project Manager', 'Construction Manager', 'Urban Planner']
    }
    if (name.toLowerCase().includes('law')) {
      return ['Advocate', 'Legal Advisor', 'Magistrate', 'Corporate Lawyer', 'Human Rights Lawyer']
    }
    if (name.toLowerCase().includes('education')) {
      return ['Secondary School Teacher', 'Education Officer', 'Curriculum Developer', 'Education Consultant', 'School Administrator']
    }
    return ['Graduate Opportunities', 'Professional Development', 'Career Advancement']
  }

  const getUnitsForProgram = (name) => {
    if (name.toLowerCase().includes('computer science')) {
      return ['Programming Fundamentals', 'Data Structures', 'Database Systems', 'Web Development', 'Artificial Intelligence', 'Software Engineering']
    }
    if (name.toLowerCase().includes('information technology')) {
      return ['Network Administration', 'Systems Analysis', 'Cloud Computing', 'IT Project Management', 'Cybersecurity', 'Database Administration']
    }
    if (name.toLowerCase().includes('nursing')) {
      return ['Anatomy & Physiology', 'Nursing Fundamentals', 'Medical-Surgical Nursing', 'Pediatric Nursing', 'Community Health Nursing', 'Nursing Research']
    }
    if (name.toLowerCase().includes('engineering')) {
      return ['Engineering Mathematics', 'Structural Analysis', 'Geotechnical Engineering', 'Transportation Engineering', 'Construction Management', 'Hydraulics']
    }
    if (name.toLowerCase().includes('law')) {
      return ['Constitutional Law', 'Criminal Law', 'Contract Law', 'Land Law', 'Company Law', 'Legal Research & Writing']
    }
    if (name.toLowerCase().includes('education')) {
      return ['Educational Psychology', 'Curriculum Development', 'Teaching Methods', 'Educational Assessment', 'Classroom Management', 'Subject Specialization']
    }
    return ['Core Units', 'Elective Units', 'Research Project', 'Practical Training']
  }


  const filteredPrograms = selectedLevel === 'all' 
    ? programs 
    : programs.filter(p => p.level === selectedLevel)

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
          <h1 className="text-5xl font-bold mb-4">Academic Programs</h1>
          <p className="text-xl text-white/90">Explore our comprehensive range of undergraduate, postgraduate, and doctoral programs</p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-white border-b shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Filter by Level:</h3>
              <div className="flex gap-3">
                <button 
                  onClick={() => setSelectedLevel('all')}
                  className={`px-6 py-2 rounded-lg font-semibold transition ${
                    selectedLevel === 'all' 
                      ? 'bg-[#8B1A1A] text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  All Programs
                </button>
                <button 
                  onClick={() => setSelectedLevel('undergraduate')}
                  className={`px-6 py-2 rounded-lg font-semibold transition ${
                    selectedLevel === 'undergraduate' 
                      ? 'bg-[#8B1A1A] text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Undergraduate
                </button>
                <button 
                  onClick={() => setSelectedLevel('postgraduate')}
                  className={`px-6 py-2 rounded-lg font-semibold transition ${
                    selectedLevel === 'postgraduate' 
                      ? 'bg-[#8B1A1A] text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Postgraduate
                </button>
                <button 
                  onClick={() => setSelectedLevel('doctoral')}
                  className={`px-6 py-2 rounded-lg font-semibold transition ${
                    selectedLevel === 'doctoral' 
                      ? 'bg-[#8B1A1A] text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Doctoral
                </button>
              </div>
            </div>
            <div className="text-gray-600">
              <span className="font-semibold">{filteredPrograms.length}</span> programs available
            </div>
          </div>
        </div>
      </div>

      {/* Programs List */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-[#8B1A1A]" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-600 mb-4">Failed to load programs: {error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-[#8B1A1A] text-white px-6 py-2 rounded hover:bg-[#6B0F0F]"
            >
              Retry
            </button>
          </div>
        ) : filteredPrograms.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <FontAwesomeIcon icon={faBook} className="text-4xl mb-4 text-gray-300" />
            <p>No programs found for the selected level.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredPrograms.map((program, index) => (
            <div key={program.id || index} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Program Header */}
              <div className="bg-gradient-to-r from-[#8B1A1A] to-[#6B0F0F] p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-4 rounded-lg">
                      <FontAwesomeIcon icon={program.icon} className="text-4xl text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{program.title}</h3>
                      <p className="text-white/90 mb-2">{program.faculty}</p>
                      <div className="flex gap-4 text-sm text-white/80">
                        <span className="flex items-center gap-2">
                          <FontAwesomeIcon icon={faClock} />
                          {program.duration}
                        </span>
                        <span className="flex items-center gap-2">
                          <FontAwesomeIcon icon={faMoneyBillWave} />
                          {program.tuition}
                        </span>
                        <span className="flex items-center gap-2 capitalize">
                          <FontAwesomeIcon icon={faGraduationCap} />
                          {program.level}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setExpandedProgram(expandedProgram === index ? null : index)}
                    className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition flex items-center gap-2"
                  >
                    {expandedProgram === index ? 'Show Less' : 'View Details'}
                    <FontAwesomeIcon icon={expandedProgram === index ? faChevronUp : faChevronDown} />
                  </button>
                </div>
              </div>

              {/* Program Content */}
              <div className="p-6">
                <p className="text-gray-700 text-lg mb-6">{program.description}</p>

                {expandedProgram === index && (
                  <div className="space-y-6 border-t pt-6">
                    {/* Entry Requirements */}
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <FontAwesomeIcon icon={faCheckCircle} className="text-[#8B1A1A]" />
                        Entry Requirements
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {program.requirements.map((req, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-700">
                            <span className="text-[#8B1A1A] mt-1">•</span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Core Units */}
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <FontAwesomeIcon icon={faBook} className="text-[#8B1A1A]" />
                        Core Units
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {program.units.map((unit, i) => (
                          <div key={i} className="bg-gray-50 p-3 rounded-lg border-l-4 border-[#8B1A1A]">
                            <p className="text-gray-700 font-medium">{unit}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Career Prospects */}
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <FontAwesomeIcon icon={faBriefcase} className="text-[#8B1A1A]" />
                        Career Prospects
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {program.careers.map((career, i) => (
                          <div key={i} className="bg-blue-50 p-3 rounded-lg text-center">
                            <p className="text-gray-700 font-medium text-sm">{career}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <button className="px-6 py-3 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-semibold">
                        Apply Now
                      </button>
                      <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold flex items-center gap-2">
                        <FontAwesomeIcon icon={faDownload} />
                        Download Brochure
                      </button>
                      <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
                        Request Information
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            ))}
          </div>
        )}
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border-t-4 border-blue-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-start gap-4">
            <FontAwesomeIcon icon={faInfoCircle} className="text-4xl text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Need Help Choosing a Program?</h3>
              <p className="text-gray-700 mb-4">
                Our academic advisors are here to help you find the perfect program that aligns with your career goals and interests.
              </p>
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-semibold">
                  Schedule a Consultation
                </button>
                <button className="px-6 py-3 bg-white border-2 border-[#8B1A1A] text-[#8B1A1A] rounded-lg hover:bg-gray-50 transition font-semibold">
                  Contact Admissions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Programs
