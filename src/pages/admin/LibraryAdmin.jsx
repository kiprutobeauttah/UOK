import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faBook,
  faBookOpen,
  faPlus,
  faSearch,
  faEdit,
  faTrash,
  faSpinner,
  faTimes,
  faSave,
  faExclamationTriangle,
  faCheckCircle,
  faUndo
} from '@fortawesome/free-solid-svg-icons'
import { libraryApi, studentsApi } from '../../services/api'

function LibraryAdmin() {
  const [activeTab, setActiveTab] = useState('catalog')
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [formData, setFormData] = useState({})
  
  // Borrowing states
  const [students, setStudents] = useState([])
  const [studentSearch, setStudentSearch] = useState('')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [studentBorrowings, setStudentBorrowings] = useState([])
  const [showIssueModal, setShowIssueModal] = useState(false)
  const [selectedBookForIssue, setSelectedBookForIssue] = useState(null)
  const [bookSearchForIssue, setBookSearchForIssue] = useState('')

  useEffect(() => {
    loadBooks()
    loadStudents()
  }, [])

  const loadStudents = async () => {
    try {
      const data = await studentsApi.getAll()
      setStudents(data)
    } catch (err) {
      console.error('Failed to load students:', err)
    }
  }

  const loadBooks = async () => {
    setLoading(true)
    try {
      const data = await libraryApi.getBooks()
      setBooks(data)
    } catch (err) {
      console.error('Failed to load books:', err)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['all', ...new Set(books.map(b => b.category).filter(Boolean))]

  const filteredBooks = books.filter(book => {
    const matchesSearch = !searchTerm || 
      book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const stats = {
    totalBooks: books.reduce((sum, b) => sum + (parseInt(b.copies_total) || 0), 0),
    available: books.reduce((sum, b) => sum + (parseInt(b.copies_available) || 0), 0),
    borrowed: books.reduce((sum, b) => sum + ((parseInt(b.copies_total) || 0) - (parseInt(b.copies_available) || 0)), 0),
    titles: books.length
  }

  const openAddModal = () => {
    setEditingBook(null)
    setFormData({ isbn: '', title: '', author: '', publisher: '', category: '', copies_total: 1, copies_available: 1, location: '' })
    setShowModal(true)
  }

  const openEditModal = (book) => {
    setEditingBook(book)
    setFormData(book)
    setShowModal(true)
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      if (editingBook) {
        await libraryApi.updateBook(editingBook.id, formData)
      } else {
        await libraryApi.createBook(formData)
      }
      setShowModal(false)
      loadBooks()
    } catch (err) {
      alert('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this book?')) return
    try {
      await libraryApi.deleteBook(id)
      loadBooks()
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  const handleSelectStudent = async (student) => {
    setSelectedStudent(student)
    setStudentSearch('')
    try {
      const borrowings = await libraryApi.getBorrowings(student.id)
      setStudentBorrowings(borrowings.filter(b => b.status === 'borrowed'))
    } catch (err) {
      console.error('Failed to load borrowings:', err)
    }
  }

  const handleIssueBook = async () => {
    if (!selectedStudent || !selectedBookForIssue) return
    setLoading(true)
    try {
      const dueDate = new Date()
      dueDate.setDate(dueDate.getDate() + 14) // 2 weeks loan period
      
      await libraryApi.borrowBook({
        book_id: selectedBookForIssue.id,
        student_id: selectedStudent.id,
        due_date: dueDate.toISOString()
      })
      
      // Refresh data
      const borrowings = await libraryApi.getBorrowings(selectedStudent.id)
      setStudentBorrowings(borrowings.filter(b => b.status === 'borrowed'))
      loadBooks()
      setShowIssueModal(false)
      setSelectedBookForIssue(null)
      setBookSearchForIssue('')
    } catch (err) {
      alert('Error issuing book: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleReturn = async (borrowingId) => {
    if (!confirm('Mark this book as returned?')) return
    try {
      await libraryApi.returnBook(borrowingId)
      // Refresh data
      if (selectedStudent) {
        const borrowings = await libraryApi.getBorrowings(selectedStudent.id)
        setStudentBorrowings(borrowings.filter(b => b.status === 'borrowed'))
      }
      loadBooks()
    } catch (err) {
      alert('Error returning book: ' + err.message)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date()
  }

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-red-600 text-white min-h-screen">
        <div className="p-6">
          <div className="mb-8">
            <h2 className="text-xl font-bold">Library Admin</h2>
            <p className="text-xs text-white/80">Book Management</p>
          </div>
          <nav className="space-y-2">
            {['dashboard', 'catalog', 'borrowings'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-4 py-3 rounded-lg transition capitalize ${
                  activeTab === tab ? 'bg-white/20' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900 capitalize">{activeTab}</h1>
          {activeTab === 'catalog' && (
            <button onClick={openAddModal} className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2">
              <FontAwesomeIcon icon={faPlus} /> Add Book
            </button>
          )}
        </div>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div>
            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Titles</p>
                    <p className="text-3xl font-bold text-red-600">{stats.titles}</p>
                  </div>
                  <FontAwesomeIcon icon={faBook} className="text-3xl text-red-600" />
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Copies</p>
                    <p className="text-3xl font-bold text-blue-600">{stats.totalBooks}</p>
                  </div>
                  <FontAwesomeIcon icon={faBookOpen} className="text-3xl text-blue-600" />
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Available</p>
                    <p className="text-3xl font-bold text-green-600">{stats.available}</p>
                  </div>
                  <FontAwesomeIcon icon={faCheckCircle} className="text-3xl text-green-600" />
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Borrowed</p>
                    <p className="text-3xl font-bold text-orange-600">{stats.borrowed}</p>
                  </div>
                  <FontAwesomeIcon icon={faExclamationTriangle} className="text-3xl text-orange-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold mb-4">Books by Category</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.filter(c => c !== 'all').map(cat => (
                  <div key={cat} className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-bold text-gray-900">{cat}</p>
                    <p className="text-2xl font-bold text-red-600">{books.filter(b => b.category === cat).length}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Catalog */}
        {activeTab === 'catalog' && (
          <div>
            <div className="bg-white rounded-lg shadow p-4 mb-6 flex gap-4">
              <div className="relative flex-1">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Search by title, author, or ISBN..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg"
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

            {loading ? (
              <div className="flex justify-center py-12">
                <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-red-600" />
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Author</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">ISBN</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Copies</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Available</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredBooks.map(book => (
                      <tr key={book.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-sm">{book.title}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{book.author}</td>
                        <td className="px-4 py-3 text-xs font-mono text-gray-500">{book.isbn}</td>
                        <td className="px-4 py-3"><span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">{book.category}</span></td>
                        <td className="px-4 py-3 text-sm">{book.copies_total}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${parseInt(book.copies_available) > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {book.copies_available}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">{book.location}</td>
                        <td className="px-4 py-3">
                          <button onClick={() => openEditModal(book)} className="text-blue-600 hover:text-blue-800 mr-2">
                            <FontAwesomeIcon icon={faEdit} />
                          </button>
                          <button onClick={() => handleDelete(book.id)} className="text-red-600 hover:text-red-800">
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredBooks.length === 0 && (
                  <div className="text-center py-8 text-gray-500">No books found</div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Borrowings */}
        {activeTab === 'borrowings' && (
          <div className="space-y-6">
            {/* Student Search */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Issue Book to Student</h3>
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
                  <input 
                    type="text"
                    placeholder="Search student by name or registration number..."
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
              
              {/* Student Search Results */}
              {studentSearch && (
                <div className="mt-4 border rounded-lg max-h-60 overflow-y-auto">
                  {students
                    .filter(s => 
                      s.student_id?.toLowerCase().includes(studentSearch.toLowerCase()) ||
                      `${s.first_name} ${s.last_name}`.toLowerCase().includes(studentSearch.toLowerCase())
                    )
                    .map(student => (
                      <div 
                        key={student.id}
                        onClick={() => handleSelectStudent(student)}
                        className={`p-3 border-b cursor-pointer hover:bg-gray-50 flex justify-between items-center ${
                          selectedStudent?.id === student.id ? 'bg-red-50' : ''
                        }`}
                      >
                        <div>
                          <p className="font-semibold">{student.first_name} {student.last_name}</p>
                          <p className="text-sm text-gray-500">{student.student_id} • {student.program_name || 'No program'}</p>
                        </div>
                        <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700">
                          Select
                        </button>
                      </div>
                    ))
                  }
                  {students.filter(s => 
                    s.student_id?.toLowerCase().includes(studentSearch.toLowerCase()) ||
                    `${s.first_name} ${s.last_name}`.toLowerCase().includes(studentSearch.toLowerCase())
                  ).length === 0 && (
                    <div className="p-4 text-center text-gray-500">No students found</div>
                  )}
                </div>
              )}
            </div>

            {/* Selected Student Info & Borrowings */}
            {selectedStudent && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {selectedStudent.first_name} {selectedStudent.last_name}
                    </h3>
                    <p className="text-gray-500">{selectedStudent.student_id} • {selectedStudent.email}</p>
                  </div>
                  <button 
                    onClick={() => setShowIssueModal(true)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                  >
                    <FontAwesomeIcon icon={faPlus} /> Issue Book
                  </button>
                </div>

                <h4 className="font-bold text-gray-700 mb-3">Current Borrowings ({studentBorrowings.length})</h4>
                {studentBorrowings.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No books currently borrowed</p>
                ) : (
                  <div className="space-y-3">
                    {studentBorrowings.map(borrowing => (
                      <div key={borrowing.id} className="border rounded-lg p-4 flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{borrowing.title}</p>
                          <p className="text-sm text-gray-500">by {borrowing.author}</p>
                          <div className="flex gap-4 mt-1 text-xs">
                            <span>Borrowed: {formatDate(borrowing.borrowed_at)}</span>
                            <span className={isOverdue(borrowing.due_date) ? 'text-red-600 font-bold' : ''}>
                              Due: {formatDate(borrowing.due_date)}
                            </span>
                            {isOverdue(borrowing.due_date) && (
                              <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded">Overdue</span>
                            )}
                          </div>
                        </div>
                        <button 
                          onClick={() => handleReturn(borrowing.id)}
                          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2 text-sm"
                        >
                          <FontAwesomeIcon icon={faUndo} /> Return
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Issue Book Modal */}
      {showIssueModal && selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold">Issue Book to {selectedStudent.first_name}</h2>
              <button onClick={() => { setShowIssueModal(false); setSelectedBookForIssue(null); setBookSearchForIssue(''); }} className="text-gray-500 hover:text-gray-700">
                <FontAwesomeIcon icon={faTimes} className="text-xl" />
              </button>
            </div>
            <div className="p-6 flex-1 overflow-y-auto">
              <div className="relative mb-4">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Search book by title or ISBN..."
                  value={bookSearchForIssue}
                  onChange={(e) => setBookSearchForIssue(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg"
                />
              </div>
              
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {books
                  .filter(b => 
                    b.copies_available > 0 && (
                      b.title?.toLowerCase().includes(bookSearchForIssue.toLowerCase()) ||
                      b.isbn?.toLowerCase().includes(bookSearchForIssue.toLowerCase())
                    )
                  )
                  .map(book => (
                    <div 
                      key={book.id}
                      onClick={() => setSelectedBookForIssue(book)}
                      className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                        selectedBookForIssue?.id === book.id ? 'border-red-500 bg-red-50' : ''
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{book.title}</p>
                          <p className="text-sm text-gray-500">by {book.author} • {book.isbn}</p>
                        </div>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                          {book.copies_available} available
                        </span>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
            <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
              <button onClick={() => { setShowIssueModal(false); setSelectedBookForIssue(null); }} className="px-6 py-2 border rounded-lg hover:bg-gray-100">Cancel</button>
              <button 
                onClick={handleIssueBook}
                disabled={!selectedBookForIssue || loading}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2 disabled:opacity-50"
              >
                {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : <FontAwesomeIcon icon={faBook} />}
                Issue Book
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold">{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <FontAwesomeIcon icon={faTimes} className="text-xl" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">ISBN</label>
                  <input type="text" value={formData.isbn || ''} onChange={e => setFormData({...formData, isbn: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="978-..." />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category *</label>
                  <select value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                    <option value="">Select...</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Literature">Literature</option>
                    <option value="Law">Law</option>
                    <option value="Medicine">Medicine</option>
                    <option value="Economics">Economics</option>
                    <option value="History">History</option>
                    <option value="Biography">Biography</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Environment">Environment</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Title *</label>
                <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Author *</label>
                  <input type="text" value={formData.author || ''} onChange={e => setFormData({...formData, author: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Publisher</label>
                  <input type="text" value={formData.publisher || ''} onChange={e => setFormData({...formData, publisher: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Total Copies</label>
                  <input type="number" value={formData.copies_total || 1} onChange={e => setFormData({...formData, copies_total: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg" min="1" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Available</label>
                  <input type="number" value={formData.copies_available || 1} onChange={e => setFormData({...formData, copies_available: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg" min="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Location</label>
                  <input type="text" value={formData.location || ''} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="Floor 2, Section A" />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
              <button onClick={() => setShowModal(false)} className="px-6 py-2 border rounded-lg hover:bg-gray-100">Cancel</button>
              <button onClick={handleSave} disabled={loading} className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2 disabled:opacity-50">
                {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : <FontAwesomeIcon icon={faSave} />}
                {editingBook ? 'Update' : 'Add Book'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LibraryAdmin
