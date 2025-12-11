import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faUser, 
  faLock, 
  faBook,
  faSearch,
  faCheckCircle,
  faTimesCircle,
  faBookOpen,
  faHistory,
  faHeart,
  faSpinner,
  faSync,
  faExclamationTriangle
} from '@fortawesome/free-solid-svg-icons'
import { authApi, libraryApi } from '../services/api'

function LibraryPortal({ onNavigateBack }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeTab, setActiveTab] = useState('catalog')
  const [studentId, setStudentId] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loading, setLoading] = useState(false)
  const [checkingAuth, setCheckingAuth] = useState(true)
  
  // Data states
  const [userData, setUserData] = useState(null)
  const [books, setBooks] = useState([])
  const [borrowedBooks, setBorrowedBooks] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [renewingId, setRenewingId] = useState(null)

  // Check existing auth on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      authApi.getCurrentUser()
        .then(data => {
          if (data.type === 'student') {
            setUserData(data.user)
            setIsLoggedIn(true)
            loadLibraryData(data.user.id)
          }
        })
        .catch(() => localStorage.removeItem('auth_token'))
        .finally(() => setCheckingAuth(false))
    } else {
      setCheckingAuth(false)
    }
  }, [])

  const loadLibraryData = async (userUuid) => {
    try {
      const [booksData, borrowingsData] = await Promise.all([
        libraryApi.getBooks(),
        libraryApi.getBorrowings(userUuid)
      ])
      setBooks(booksData)
      setBorrowedBooks(borrowingsData.filter(b => b.status === 'borrowed'))
    } catch (err) {
      console.error('Failed to load library data:', err)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoading(true)
    
    try {
      const data = await authApi.studentLogin(studentId, password)
      localStorage.setItem('auth_token', data.token)
      setUserData(data.user)
      setIsLoggedIn(true)
      loadLibraryData(data.user.id)
    } catch (err) {
      setLoginError(err.message || 'Invalid Student ID or Password')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    setIsLoggedIn(false)
    setUserData(null)
    setBooks([])
    setBorrowedBooks([])
  }

  const handleRenew = async (borrowingId) => {
    setRenewingId(borrowingId)
    try {
      await libraryApi.renewBook(borrowingId)
      // Reload borrowings to get updated due date
      if (userData) {
        const borrowingsData = await libraryApi.getBorrowings(userData.id)
        setBorrowedBooks(borrowingsData.filter(b => b.status === 'borrowed'))
      }
    } catch (err) {
      alert('Failed to renew: ' + err.message)
    } finally {
      setRenewingId(null)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date()
  }

  const filteredBooks = books.filter(book => 
    book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.isbn?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F] flex items-center justify-center">
        <FontAwesomeIcon icon={faSpinner} spin className="text-5xl text-white" />
      </div>
    )
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F] flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <button onClick={onNavigateBack} className="mb-4 text-white/80 hover:text-white transition">
            ← Back
          </button>
          <div className="text-center mb-8">
            <div className="inline-block bg-white p-4 rounded-full mb-4">
              <FontAwesomeIcon icon={faBook} className="text-5xl text-[#8B1A1A]" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Library Portal</h1>
            <p className="text-white/80">University of Kenya</p>
          </div>

          <div className="bg-white rounded-lg shadow-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Login to Library</h2>
            
            <form className="space-y-4" onSubmit={handleLogin}>
              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {loginError}
                </div>
              )}
              <div>
                <label className="block text-gray-700 font-medium mb-2">Student ID</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faUser} className="absolute left-3 top-3 text-gray-400" />
                  <input 
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1A1A]"
                    placeholder="e.g., STU001"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Password</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faLock} className="absolute left-3 top-3 text-gray-400" />
                  <input 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1A1A]"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#8B1A1A] text-white py-3 rounded-lg hover:bg-[#6B0F0F] transition font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading && <FontAwesomeIcon icon={faSpinner} spin />}
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200 bg-blue-50 -mx-8 -mb-8 px-8 py-4 rounded-b-lg">
              <p className="text-sm text-blue-800 font-medium mb-2">Demo Credentials:</p>
              <p className="text-sm text-blue-700">Student ID: STU001 - STU008</p>
              <p className="text-sm text-blue-700">Password: any (no password set)</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#8B1A1A] text-white py-4 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faBook} className="text-2xl" />
              <div>
                <h1 className="text-xl font-bold">Library Portal</h1>
                <p className="text-xs text-white/80">University of Kenya</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm">Welcome, {userData?.first_name}</span>
              <button 
                onClick={handleLogout}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded transition text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#8B1A1A]">{books.length}</div>
              <div className="text-sm text-gray-600">Total Books</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {books.reduce((sum, b) => sum + (b.copies_available || 0), 0)}
              </div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{borrowedBooks.length}</div>
              <div className="text-sm text-gray-600">My Borrowed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {borrowedBooks.filter(b => isOverdue(b.due_date)).length}
              </div>
              <div className="text-sm text-gray-600">Overdue</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-6">
            {[
              { id: 'catalog', icon: faSearch, label: 'Search Catalog' },
              { id: 'borrowed', icon: faBookOpen, label: `My Books (${borrowedBooks.length})` },
              { id: 'history', icon: faHistory, label: 'History' },
              { id: 'favorites', icon: faHeart, label: 'Favorites' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 transition font-medium ${
                  activeTab === tab.id 
                    ? 'border-[#8B1A1A] text-[#8B1A1A]' 
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <FontAwesomeIcon icon={tab.icon} className="mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'catalog' && (
          <div>
            {/* Search Bar */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Search Library Catalog</h2>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search books by title, author, or ISBN..." 
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1A1A]"
                  />
                </div>
              </div>
            </div>

            {/* Book Results */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Available Books ({filteredBooks.length})
              </h2>
              {filteredBooks.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <FontAwesomeIcon icon={faBook} className="text-4xl mb-4 text-gray-300" />
                  <p>No books found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredBooks.map((book) => (
                    <div key={book.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-16 bg-[#8B1A1A] rounded flex items-center justify-center flex-shrink-0">
                              <FontAwesomeIcon icon={faBook} className="text-white text-xl" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-gray-900 mb-1">{book.title}</h3>
                              <p className="text-gray-600 text-sm mb-2">by {book.author}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                {book.isbn && <span>ISBN: {book.isbn}</span>}
                                {book.category && (
                                  <span className="px-2 py-1 bg-gray-100 rounded text-xs">{book.category}</span>
                                )}
                                {book.location && <span>Location: {book.location}</span>}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          {book.copies_available > 0 ? (
                            <div>
                              <div className="flex items-center gap-2 text-green-600 font-semibold mb-2">
                                <FontAwesomeIcon icon={faCheckCircle} />
                                {book.copies_available} of {book.copies_total} available
                              </div>
                              <button 
                                className="px-4 py-2 bg-[#8B1A1A] text-white rounded hover:bg-[#6B0F0F] transition text-sm font-semibold"
                              >
                                View Details
                              </button>
                            </div>
                          ) : (
                            <div>
                              <div className="flex items-center gap-2 text-red-600 font-semibold mb-2">
                                <FontAwesomeIcon icon={faTimesCircle} />
                                All {book.copies_total} copies borrowed
                              </div>
                              <button className="px-4 py-2 bg-gray-300 text-gray-600 rounded cursor-not-allowed text-sm font-semibold" disabled>
                                Unavailable
                              </button>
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
        )}

        {activeTab === 'borrowed' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Borrowed Books</h2>
            {borrowedBooks.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <FontAwesomeIcon icon={faBookOpen} className="text-4xl mb-4 text-gray-300" />
                <p>You haven't borrowed any books yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {borrowedBooks.map((book) => (
                  <div key={book.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{book.title}</h3>
                        <p className="text-gray-600 text-sm mb-2">by {book.author}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-600">
                            Borrowed: {formatDate(book.borrowed_at)}
                          </span>
                          <span className={`font-semibold ${isOverdue(book.due_date) ? 'text-red-600' : 'text-gray-600'}`}>
                            Due: {formatDate(book.due_date)}
                          </span>
                          {isOverdue(book.due_date) ? (
                            <span className="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-700 flex items-center gap-1">
                              <FontAwesomeIcon icon={faExclamationTriangle} />
                              Overdue
                            </span>
                          ) : (
                            <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">
                              Active
                            </span>
                          )}
                        </div>
                      </div>
                      <button 
                        onClick={() => handleRenew(book.id)}
                        disabled={renewingId === book.id}
                        className="px-4 py-2 bg-[#8B1A1A] text-white rounded hover:bg-[#6B0F0F] transition text-sm font-semibold disabled:opacity-50 flex items-center gap-2"
                      >
                        {renewingId === book.id ? (
                          <>
                            <FontAwesomeIcon icon={faSpinner} spin />
                            Renewing...
                          </>
                        ) : (
                          <>
                            <FontAwesomeIcon icon={faSync} />
                            Renew (+14 days)
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Borrowing History</h2>
            <p className="text-gray-600">Your complete borrowing history will appear here.</p>
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Favorite Books</h2>
            <p className="text-gray-600">Save your favorite books for quick access.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default LibraryPortal
