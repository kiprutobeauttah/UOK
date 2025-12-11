import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faBook, 
  faLaptop,
  faNewspaper,
  faGraduationCap,
  faClock,
  faMapMarkerAlt,
  faDatabase,
  faChevronRight,
  faSearch,
  faSpinner,
  faBookOpen,
  faUsers,
  faWifi,
  faPrint,
  faDesktop
} from '@fortawesome/free-solid-svg-icons'
import { libraryApi } from '../services/api'

function Library({ onNavigateBack, onNavigateToLibraryLogin }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    libraryApi.getBooks()
      .then(data => setBooks(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const categories = ['all', ...new Set(books.map(b => b.category).filter(Boolean))]
  
  const filteredBooks = books.filter(book => {
    const matchesSearch = !searchTerm || 
      book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const stats = {
    totalBooks: books.reduce((sum, b) => sum + (parseInt(b.copies_total) || 0), 0),
    availableBooks: books.reduce((sum, b) => sum + (parseInt(b.copies_available) || 0), 0),
    categories: new Set(books.map(b => b.category)).size,
    titles: books.length
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#8B1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <button onClick={onNavigateBack} className="mb-4 text-white/80 hover:text-white transition">
            ← Back to Home
          </button>
          <h1 className="text-5xl font-bold mb-4">University Library</h1>
          <p className="text-xl text-white/90">Access our extensive collection of books, journals, and digital resources</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-[#8B1A1A]">{stats.titles}</div>
            <div className="text-gray-600 text-sm">Book Titles</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-[#8B1A1A]">{stats.totalBooks}</div>
            <div className="text-gray-600 text-sm">Total Copies</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-green-600">{stats.availableBooks}</div>
            <div className="text-gray-600 text-sm">Available Now</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-[#8B1A1A]">{stats.categories}</div>
            <div className="text-gray-600 text-sm">Categories</div>
          </div>
        </div>

        {/* Quick Access Services */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Library Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button onClick={onNavigateToLibraryLogin} className="p-6 bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F] text-white rounded-lg hover:shadow-xl transition text-center">
              <FontAwesomeIcon icon={faBook} className="text-3xl mb-3" />
              <h3 className="font-bold mb-1">Borrow Books</h3>
              <p className="text-white/80 text-xs">Login Required</p>
            </button>
            <button onClick={onNavigateToLibraryLogin} className="p-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-lg hover:shadow-xl transition text-center">
              <FontAwesomeIcon icon={faLaptop} className="text-3xl mb-3" />
              <h3 className="font-bold mb-1">E-Resources</h3>
              <p className="text-white/80 text-xs">100,000+ E-books</p>
            </button>
            <button onClick={onNavigateToLibraryLogin} className="p-6 bg-gradient-to-br from-green-600 to-green-800 text-white rounded-lg hover:shadow-xl transition text-center">
              <FontAwesomeIcon icon={faDatabase} className="text-3xl mb-3" />
              <h3 className="font-bold mb-1">Research DB</h3>
              <p className="text-white/80 text-xs">50+ Databases</p>
            </button>
            <button onClick={onNavigateToLibraryLogin} className="p-6 bg-gradient-to-br from-purple-600 to-purple-800 text-white rounded-lg hover:shadow-xl transition text-center">
              <FontAwesomeIcon icon={faBookOpen} className="text-3xl mb-3" />
              <h3 className="font-bold mb-1">My Account</h3>
              <p className="text-white/80 text-xs">View Borrowed</p>
            </button>
          </div>
        </div>

        {/* Book Catalog Preview */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <h2 className="text-2xl font-bold text-gray-900">Book Catalog</h2>
            <div className="flex gap-3">
              <div className="relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Search books..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border rounded-lg w-64"
                />
              </div>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border rounded-lg"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-[#8B1A1A]" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBooks.slice(0, 12).map(book => (
                <div key={book.id} className="border rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex gap-4">
                    <div className="w-16 h-20 bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F] rounded flex items-center justify-center flex-shrink-0">
                      <FontAwesomeIcon icon={faBook} className="text-white text-xl" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 text-sm truncate" title={book.title}>{book.title}</h3>
                      <p className="text-gray-600 text-xs truncate">{book.author}</p>
                      <p className="text-gray-400 text-xs mt-1">{book.category}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className={`text-xs px-2 py-0.5 rounded ${parseInt(book.copies_available) > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {book.copies_available} available
                        </span>
                        <span className="text-xs text-gray-400">{book.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredBooks.length > 12 && (
            <div className="text-center mt-6">
              <button onClick={onNavigateToLibraryLogin} className="px-6 py-2 bg-[#8B1A1A] text-white rounded-lg hover:bg-[#6B0F0F]">
                View All {filteredBooks.length} Books →
              </button>
            </div>
          )}

          {filteredBooks.length === 0 && !loading && (
            <div className="text-center py-12 text-gray-500">
              <FontAwesomeIcon icon={faBook} className="text-4xl mb-4 text-gray-300" />
              <p>No books found matching your search</p>
            </div>
          )}
        </div>

        {/* Facilities Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Library Facilities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FontAwesomeIcon icon={faDesktop} className="text-3xl text-[#8B1A1A] mb-2" />
                  <h3 className="font-bold text-sm">Computer Lab</h3>
                  <p className="text-xs text-gray-500">100+ workstations</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FontAwesomeIcon icon={faWifi} className="text-3xl text-[#8B1A1A] mb-2" />
                  <h3 className="font-bold text-sm">Free WiFi</h3>
                  <p className="text-xs text-gray-500">High-speed internet</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FontAwesomeIcon icon={faUsers} className="text-3xl text-[#8B1A1A] mb-2" />
                  <h3 className="font-bold text-sm">Study Rooms</h3>
                  <p className="text-xs text-gray-500">20 group rooms</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FontAwesomeIcon icon={faPrint} className="text-3xl text-[#8B1A1A] mb-2" />
                  <h3 className="font-bold text-sm">Printing</h3>
                  <p className="text-xs text-gray-500">Print & scan services</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FontAwesomeIcon icon={faBookOpen} className="text-3xl text-[#8B1A1A] mb-2" />
                  <h3 className="font-bold text-sm">Reading Areas</h3>
                  <p className="text-xs text-gray-500">500+ seats</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FontAwesomeIcon icon={faGraduationCap} className="text-3xl text-[#8B1A1A] mb-2" />
                  <h3 className="font-bold text-sm">Research Help</h3>
                  <p className="text-xs text-gray-500">Expert librarians</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-[#8B1A1A] text-white px-4 py-3 font-bold">
                <FontAwesomeIcon icon={faClock} className="mr-2" />
                Opening Hours
              </div>
              <div className="p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-semibold">7:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-semibold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-semibold">10:00 AM - 4:00 PM</span>
                </div>
                <div className="pt-3 border-t mt-3 text-xs text-gray-500">
                  Extended hours during exam periods
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-[#6B0F0F] text-white px-4 py-3 font-bold">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2" />
                Location
              </div>
              <div className="p-4 text-sm text-gray-600">
                <p>Main Library Building</p>
                <p>University of Kenya Campus</p>
                <p>Nairobi, Kenya</p>
                <p className="mt-2">
                  <strong>Tel:</strong> +254 700 000 002<br />
                  <strong>Email:</strong> library@uok.ac.ke
                </p>
              </div>
            </div>

            <button 
              onClick={onNavigateToLibraryLogin}
              className="w-full bg-[#8B1A1A] text-white py-4 rounded-lg hover:bg-[#6B0F0F] font-bold flex items-center justify-center gap-2"
            >
              <FontAwesomeIcon icon={faBook} />
              Login to Library Portal
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>

        {/* Featured Collections */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="border-l-4 border-[#8B1A1A] pl-4">
              <h3 className="font-bold text-lg">Kenyan Literature</h3>
              <p className="text-gray-600 text-sm">Works by Ngugi wa Thiongo, Grace Ogot, Meja Mwangi and more</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="font-bold text-lg">Computer Science</h3>
              <p className="text-gray-600 text-sm">Programming, databases, networks, and software engineering</p>
            </div>
            <div className="border-l-4 border-green-600 pl-4">
              <h3 className="font-bold text-lg">Law & Governance</h3>
              <p className="text-gray-600 text-sm">Kenyan constitution, business law, and legal studies</p>
            </div>
            <div className="border-l-4 border-purple-600 pl-4">
              <h3 className="font-bold text-lg">Medical Sciences</h3>
              <p className="text-gray-600 text-sm">Clinical medicine, tropical diseases, and healthcare</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Library
