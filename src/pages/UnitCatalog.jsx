import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faBook,
  faSearch,
  faGraduationCap,
  faClock,
  faChevronDown,
  faChevronUp,
  faDownload,
  faInfoCircle,
  faSpinner
} from '@fortawesome/free-solid-svg-icons'
import { unitsApi } from '../services/api'

function UnitCatalog({ onNavigateBack }) {
  const [selectedSchool, setSelectedSchool] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedUnit, setExpandedUnit] = useState(null)
  const [units, setUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchUnits()
  }, [])

  const fetchUnits = async () => {
    try {
      setLoading(true)
      const data = await unitsApi.getAll()
      setUnits(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const filteredUnits = units.filter(unit => {
    const matchesSchool = selectedSchool === 'all' || unit.school === selectedSchool
    const matchesLevel = selectedLevel === 'all' || unit.level === selectedLevel
    const matchesSearch = unit.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         unit.code?.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSchool && matchesLevel && matchesSearch
  })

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
            <FontAwesomeIcon icon={faBook} className="text-5xl" />
            <div>
              <h1 className="text-5xl font-bold">Unit Catalog</h1>
              <p className="text-xl text-white/90 mt-2">Academic Year 2025/2026</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white border-b shadow sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search units by name or code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1A1A]"
                />
              </div>
            </div>
            <div>
              <select
                value={selectedSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1A1A]"
              >
                <option value="all">All Schools</option>
                <option value="Computing">School of Computing</option>
                <option value="Engineering">School of Engineering</option>
                <option value="Law">School of Law</option>
                <option value="Nursing">School of Nursing</option>
                <option value="Education">School of Education</option>
              </select>
            </div>
            <div>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1A1A]"
              >
                <option value="all">All Levels</option>
                <option value="undergraduate">Undergraduate</option>
                <option value="postgraduate">Postgraduate</option>
                <option value="doctoral">Doctoral</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-gray-600">
              <span className="font-semibold">{filteredUnits.length}</span> units found
            </p>
            <button className="px-4 py-2 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-semibold flex items-center gap-2">
              <FontAwesomeIcon icon={faDownload} />
              Download Full Catalog
            </button>
          </div>
        </div>
      </div>

      {/* Units List */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          <div className="text-center py-12">
            <FontAwesomeIcon icon={faSpinner} className="text-4xl text-[#8B1A1A] animate-spin mb-4" />
            <p className="text-gray-600">Loading units...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-600 mb-4">{error}</p>
            <button onClick={fetchUnits} className="px-4 py-2 bg-[#8B1A1A] text-white rounded-lg">
              Retry
            </button>
          </div>
        ) : filteredUnits.length === 0 ? (
          <div className="text-center py-12">
            <FontAwesomeIcon icon={faBook} className="text-6xl text-gray-300 mb-4" />
            <p className="text-gray-600 text-lg">No units found matching your criteria</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredUnits.map((unit, index) => (
              <div key={unit.id || index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-l-4 border-[#8B1A1A]">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-[#8B1A1A] text-white rounded-full text-sm font-bold">
                          {unit.code}
                        </span>
                        {unit.level && (
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold capitalize">
                            {unit.level}
                          </span>
                        )}
                        {unit.school && (
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                            School of {unit.school}
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{unit.name}</h3>
                      <p className="text-gray-700 mb-4">{unit.description}</p>
                      <div className="flex gap-6 text-sm text-gray-600">
                        <span className="flex items-center gap-2">
                          <FontAwesomeIcon icon={faGraduationCap} />
                          {unit.credits} Credits
                        </span>
                        {unit.hours && (
                          <span className="flex items-center gap-2">
                            <FontAwesomeIcon icon={faClock} />
                            {unit.hours}
                          </span>
                        )}
                        <span className="flex items-center gap-2">
                          <FontAwesomeIcon icon={faBook} />
                          Prerequisites: {unit.prerequisites || 'None'}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setExpandedUnit(expandedUnit === index ? null : index)}
                      className="ml-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition flex items-center gap-2"
                    >
                      {expandedUnit === index ? 'Hide' : 'Details'}
                      <FontAwesomeIcon icon={expandedUnit === index ? faChevronUp : faChevronDown} />
                    </button>
                  </div>
                </div>

                {expandedUnit === index && (
                  <div className="p-6 border-t bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-3">Learning Objectives</h4>
                        <ul className="space-y-2">
                          {(unit.objectives || []).map((obj, i) => (
                            <li key={i} className="flex items-start gap-2 text-gray-700">
                              <span className="text-[#8B1A1A] mt-1">•</span>
                              {obj}
                            </li>
                          ))}
                          {(!unit.objectives || unit.objectives.length === 0) && (
                            <li className="text-gray-500">No objectives specified</li>
                          )}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-3">Assessment Method</h4>
                        <p className="text-gray-700">{unit.assessment || 'Assessment details not available'}</p>
                      </div>
                    </div>
                  </div>
                )}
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
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Unit Registration Information</h3>
              <p className="text-gray-700 mb-4">
                Students must meet all prerequisites before enrolling in a unit. Unit availability may vary by semester. 
                Contact your academic advisor for personalized unit planning and registration assistance.
              </p>
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F] transition font-semibold">
                  Contact Academic Advisor
                </button>
                <button className="px-6 py-3 bg-white border-2 border-[#8B1A1A] text-[#8B1A1A] rounded-lg hover:bg-gray-50 transition font-semibold">
                  View Registration Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UnitCatalog
