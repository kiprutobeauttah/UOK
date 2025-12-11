import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faNewspaper,
  faFileAlt,
  faChartLine,
  faEdit,
  faTrash,
  faPlus,
  faSpinner,
  faCalendar,
  faBook,
  faGraduationCap,
  faTimes,
  faSave
} from '@fortawesome/free-solid-svg-icons'
import { newsApi, announcementsApi, programsApi, unitsApi, calendarApi } from '../../services/api'

function CMSAdmin() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({})
  
  // Data states
  const [news, setNews] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [programs, setPrograms] = useState([])
  const [units, setUnits] = useState([])
  const [calendar, setCalendar] = useState([])
  const [stats, setStats] = useState({ news: 0, announcements: 0, programs: 0, units: 0, events: 0 })

  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    setLoading(true)
    try {
      const [newsData, announcementsData, programsData, unitsData, calendarData] = await Promise.all([
        newsApi.getAll(),
        announcementsApi.getAll(),
        programsApi.getAll(),
        unitsApi.getAll(),
        calendarApi.getAll()
      ])
      setNews(newsData)
      setAnnouncements(announcementsData)
      setPrograms(programsData)
      setUnits(unitsData)
      setCalendar(calendarData)
      setStats({
        news: newsData.length,
        announcements: announcementsData.length,
        programs: programsData.length,
        units: unitsData.length,
        events: calendarData.length
      })
    } catch (err) {
      console.error('Failed to load data:', err)
    } finally {
      setLoading(false)
    }
  }

  const openAddModal = (type) => {
    setEditingItem(null)
    setFormData(getEmptyForm(type))
    setShowModal(type)
  }

  const openEditModal = (type, item) => {
    setEditingItem(item)
    setFormData(item)
    setShowModal(type)
  }

  const getEmptyForm = (type) => {
    switch(type) {
      case 'news': return { title: '', content: '', summary: '', category: '', image_url: '' }
      case 'announcements': return { title: '', content: '', category: '', priority: 'normal', target_audience: 'All' }
      case 'programs': return { name: '', code: '', degree_type: '', department: '', duration: '', description: '' }
      case 'units': return { code: '', name: '', description: '', credits: 3, school: '', level: 'undergraduate', hours: '', prerequisites: '', instructor: '', schedule: '', capacity: 30 }
      case 'events': return { title: '', description: '', event_type: '', start_date: '', end_date: '', semester: '' }
      default: return {}
    }
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      const api = { news: newsApi, announcements: announcementsApi, programs: programsApi, units: unitsApi, events: calendarApi }[showModal]
      if (editingItem) {
        await api.update(editingItem.id, formData)
      } else {
        await api.create(formData)
      }
      setShowModal(false)
      loadAllData()
    } catch (err) {
      alert('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (type, id) => {
    if (!confirm('Are you sure you want to delete this item?')) return
    setLoading(true)
    try {
      const api = { news: newsApi, announcements: announcementsApi, programs: programsApi, units: unitsApi, events: calendarApi }[type]
      await api.delete(id)
      loadAllData()
    } catch (err) {
      alert('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'news', label: 'News & Articles', icon: faNewspaper },
    { id: 'announcements', label: 'Announcements', icon: faFileAlt },
    { id: 'events', label: 'Calendar Events', icon: faCalendar },
    { id: 'programs', label: 'Programs', icon: faGraduationCap },
    { id: 'units', label: 'Units', icon: faBook }
  ]

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-purple-600 text-white min-h-screen">
        <div className="p-6">
          <div className="mb-8">
            <h2 className="text-xl font-bold">CMS Admin</h2>
            <p className="text-xs text-white/80">Content Management</p>
          </div>
          <nav className="space-y-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-2 ${
                  activeTab === tab.id ? 'bg-white/20' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {tab.icon && <FontAwesomeIcon icon={tab.icon} />}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            {tabs.find(t => t.id === activeTab)?.label || 'Dashboard'}
          </h1>
          {activeTab !== 'dashboard' && (
            <button 
              onClick={() => openAddModal(activeTab)}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2 font-semibold"
            >
              <FontAwesomeIcon icon={faPlus} /> Add New
            </button>
          )}
        </div>

        {loading && (
          <div className="flex justify-center py-12">
            <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-purple-600" />
          </div>
        )}

        {!loading && activeTab === 'dashboard' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
              {[
                { label: 'News', count: stats.news, icon: faNewspaper },
                { label: 'Announcements', count: stats.announcements, icon: faFileAlt },
                { label: 'Programs', count: stats.programs, icon: faGraduationCap },
                { label: 'Units', count: stats.units, icon: faBook },
                { label: 'Events', count: stats.events, icon: faCalendar }
              ].map(stat => (
                <div key={stat.label} className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600 font-medium text-sm">{stat.label}</h3>
                    <FontAwesomeIcon icon={stat.icon} className="text-purple-600 text-xl" />
                  </div>
                  <div className="text-3xl font-bold text-purple-600">{stat.count}</div>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {tabs.filter(t => t.id !== 'dashboard').map(tab => (
                  <button 
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); openAddModal(tab.id) }}
                    className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-600 hover:bg-purple-50 text-center"
                  >
                    <FontAwesomeIcon icon={tab.icon} className="text-2xl text-purple-600 mb-2" />
                    <p className="font-semibold text-sm">Add {tab.label.split(' ')[0]}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* News Table */}
        {!loading && activeTab === 'news' && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Published</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {news.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{item.title}</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">{item.category || '-'}</span></td>
                    <td className="px-6 py-4 text-sm text-gray-500">{formatDate(item.published_at)}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button onClick={() => openEditModal('news', item)} className="text-blue-600 hover:text-blue-800"><FontAwesomeIcon icon={faEdit} /></button>
                      <button onClick={() => handleDelete('news', item.id)} className="text-red-600 hover:text-red-800"><FontAwesomeIcon icon={faTrash} /></button>
                    </td>
                  </tr>
                ))}
                {news.length === 0 && <tr><td colSpan="4" className="px-6 py-8 text-center text-gray-500">No news articles yet</td></tr>}
              </tbody>
            </table>
          </div>
        )}

        {/* Announcements Table */}
        {!loading && activeTab === 'announcements' && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Audience</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {announcements.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{item.title}</td>
                    <td className="px-6 py-4 text-sm">{item.category || '-'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${item.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">{item.target_audience}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button onClick={() => openEditModal('announcements', item)} className="text-blue-600 hover:text-blue-800"><FontAwesomeIcon icon={faEdit} /></button>
                      <button onClick={() => handleDelete('announcements', item.id)} className="text-red-600 hover:text-red-800"><FontAwesomeIcon icon={faTrash} /></button>
                    </td>
                  </tr>
                ))}
                {announcements.length === 0 && <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">No announcements yet</td></tr>}
              </tbody>
            </table>
          </div>
        )}

        {/* Programs Table */}
        {!loading && activeTab === 'programs' && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Degree</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {programs.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-mono font-bold">{item.code}</td>
                    <td className="px-6 py-4 font-medium">{item.name}</td>
                    <td className="px-6 py-4 text-sm">{item.degree_type}</td>
                    <td className="px-6 py-4 text-sm">{item.department}</td>
                    <td className="px-6 py-4 text-sm">{item.duration}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button onClick={() => openEditModal('programs', item)} className="text-blue-600 hover:text-blue-800"><FontAwesomeIcon icon={faEdit} /></button>
                      <button onClick={() => handleDelete('programs', item.id)} className="text-red-600 hover:text-red-800"><FontAwesomeIcon icon={faTrash} /></button>
                    </td>
                  </tr>
                ))}
                {programs.length === 0 && <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">No programs yet</td></tr>}
              </tbody>
            </table>
          </div>
        )}

        {/* Units Table */}
        {!loading && activeTab === 'units' && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credits</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">School</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {units.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-mono font-bold">{item.code}</td>
                    <td className="px-6 py-4 font-medium">{item.name}</td>
                    <td className="px-6 py-4">{item.credits}</td>
                    <td className="px-6 py-4 text-sm">{item.school || '-'}</td>
                    <td className="px-6 py-4 text-sm capitalize">{item.level || '-'}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button onClick={() => openEditModal('units', item)} className="text-blue-600 hover:text-blue-800"><FontAwesomeIcon icon={faEdit} /></button>
                      <button onClick={() => handleDelete('units', item.id)} className="text-red-600 hover:text-red-800"><FontAwesomeIcon icon={faTrash} /></button>
                    </td>
                  </tr>
                ))}
                {units.length === 0 && <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">No units yet</td></tr>}
              </tbody>
            </table>
          </div>
        )}

        {/* Events Table */}
        {!loading && activeTab === 'events' && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Semester</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {calendar.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{item.title}</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">{item.event_type}</span></td>
                    <td className="px-6 py-4 text-sm">{item.start_date?.split('T')[0]}</td>
                    <td className="px-6 py-4 text-sm">{item.end_date?.split('T')[0] || '-'}</td>
                    <td className="px-6 py-4 text-sm">{item.semester}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button onClick={() => openEditModal('events', item)} className="text-blue-600 hover:text-blue-800"><FontAwesomeIcon icon={faEdit} /></button>
                      <button onClick={() => handleDelete('events', item.id)} className="text-red-600 hover:text-red-800"><FontAwesomeIcon icon={faTrash} /></button>
                    </td>
                  </tr>
                ))}
                {calendar.length === 0 && <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">No events yet</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold">{editingItem ? 'Edit' : 'Add'} {showModal.charAt(0).toUpperCase() + showModal.slice(1)}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <FontAwesomeIcon icon={faTimes} className="text-xl" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {/* News Form */}
              {showModal === 'news' && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1">Title *</label>
                    <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Summary</label>
                    <input type="text" value={formData.summary || ''} onChange={e => setFormData({...formData, summary: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Content *</label>
                    <textarea rows="6" value={formData.content || ''} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Category</label>
                      <select value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select...</option>
                        <option value="Academic">Academic</option>
                        <option value="Research">Research</option>
                        <option value="Students">Students</option>
                        <option value="Events">Events</option>
                        <option value="Campus">Campus</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Image URL</label>
                      <input type="text" value={formData.image_url || ''} onChange={e => setFormData({...formData, image_url: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="https://..." />
                    </div>
                  </div>
                </>
              )}

              {/* Announcements Form */}
              {showModal === 'announcements' && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1">Title *</label>
                    <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Content *</label>
                    <textarea rows="4" value={formData.content || ''} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Category</label>
                      <input type="text" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Priority</label>
                      <select value={formData.priority || 'normal'} onChange={e => setFormData({...formData, priority: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                        <option value="normal">Normal</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Audience</label>
                      <select value={formData.target_audience || 'All'} onChange={e => setFormData({...formData, target_audience: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                        <option value="All">All</option>
                        <option value="Students">Students</option>
                        <option value="Staff">Staff</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* Programs Form */}
              {showModal === 'programs' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Program Code *</label>
                      <input type="text" value={formData.code || ''} onChange={e => setFormData({...formData, code: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., CS" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Program Name *</label>
                      <input type="text" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Degree Type</label>
                      <input type="text" value={formData.degree_type || ''} onChange={e => setFormData({...formData, degree_type: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., Bachelor of Science" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Department</label>
                      <input type="text" value={formData.department || ''} onChange={e => setFormData({...formData, department: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Duration</label>
                      <input type="text" value={formData.duration || ''} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., 4 years" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea rows="3" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                </>
              )}

              {/* Units Form */}
              {showModal === 'units' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Unit Code *</label>
                      <input type="text" value={formData.code || ''} onChange={e => setFormData({...formData, code: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., CS101" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Unit Name *</label>
                      <input type="text" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea rows="3" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Credits</label>
                      <input type="number" value={formData.credits || 3} onChange={e => setFormData({...formData, credits: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">School</label>
                      <select value={formData.school || ''} onChange={e => setFormData({...formData, school: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select...</option>
                        <option value="Computing">Computing</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Law">Law</option>
                        <option value="Nursing">Nursing</option>
                        <option value="Education">Education</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Level</label>
                      <select value={formData.level || 'undergraduate'} onChange={e => setFormData({...formData, level: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                        <option value="undergraduate">Undergraduate</option>
                        <option value="postgraduate">Postgraduate</option>
                        <option value="doctoral">Doctoral</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Hours</label>
                      <input type="text" value={formData.hours || ''} onChange={e => setFormData({...formData, hours: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., 3 hours/week" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Prerequisites</label>
                      <input type="text" value={formData.prerequisites || ''} onChange={e => setFormData({...formData, prerequisites: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., CS101, CS102" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Instructor</label>
                      <input type="text" value={formData.instructor || ''} onChange={e => setFormData({...formData, instructor: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Schedule</label>
                    <input type="text" value={formData.schedule || ''} onChange={e => setFormData({...formData, schedule: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., MWF 9:00-10:00" />
                  </div>
                </>
              )}

              {/* Events Form */}
              {showModal === 'events' && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1">Event Title *</label>
                    <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea rows="3" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Event Type</label>
                      <select value={formData.event_type || ''} onChange={e => setFormData({...formData, event_type: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                        <option value="">Select...</option>
                        <option value="semester">Semester</option>
                        <option value="exam">Exam</option>
                        <option value="holiday">Holiday</option>
                        <option value="break">Break</option>
                        <option value="event">Event</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Start Date *</label>
                      <input type="date" value={formData.start_date?.split('T')[0] || ''} onChange={e => setFormData({...formData, start_date: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">End Date</label>
                      <input type="date" value={formData.end_date?.split('T')[0] || ''} onChange={e => setFormData({...formData, end_date: e.target.value})} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Semester</label>
                    <input type="text" value={formData.semester || ''} onChange={e => setFormData({...formData, semester: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., Fall 2025" />
                  </div>
                </>
              )}
            </div>
            <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
              <button onClick={() => setShowModal(false)} className="px-6 py-2 border rounded-lg hover:bg-gray-100">Cancel</button>
              <button onClick={handleSave} disabled={loading} className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2 disabled:opacity-50">
                {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : <FontAwesomeIcon icon={faSave} />}
                {editingItem ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CMSAdmin
