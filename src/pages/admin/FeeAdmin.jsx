import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faMoneyBillWave,
  faUsers,
  faChartLine,
  faSearch,
  faDownload,
  faExclamationTriangle
} from '@fortawesome/free-solid-svg-icons'
import AdminAuth from '../../components/AdminAuth'

function FeeAdmin({ onNavigateBack }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')

  const credentials = {
    id: 'FEE001',
    password: 'fee@2025',
    securityCode: 'FEE999'
  }

  if (!isAuthenticated) {
    return (
      <AdminAuth 
        onAuthenticate={setIsAuthenticated}
        moduleName="Fee Admin"
        themeColor="green"
        credentials={credentials}
      />
    )
  }

  const feeStats = {
    totalCollected: 45000000,
    pendingPayments: 12500000,
    totalStudents: 1250,
    defaulters: 85
  }

  const recentPayments = [
    { id: 1, studentId: 'UOK12345', name: 'John Doe', amount: 50000, date: 'Dec 7, 2025', status: 'Completed' },
    { id: 2, studentId: 'UOK12346', name: 'Jane Smith', amount: 75000, date: 'Dec 7, 2025', status: 'Completed' },
    { id: 3, studentId: 'UOK12347', name: 'Mike Johnson', amount: 50000, date: 'Dec 6, 2025', status: 'Pending' },
    { id: 4, studentId: 'UOK12348', name: 'Sarah Williams', amount: 100000, date: 'Dec 6, 2025', status: 'Completed' }
  ]

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-green-600 text-white min-h-screen">
        <div className="p-6">
          <div className="mb-8">
            <h2 className="text-xl font-bold">Fee Admin</h2>
            <p className="text-xs text-white/80">Financial Management</p>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTab === 'dashboard' 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTab === 'payments' 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              Payments
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTab === 'students' 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              Student Fees
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTab === 'reports' 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              Reports
            </button>
          </nav>

          <div className="absolute bottom-6 left-6 right-6">
            <button 
              onClick={() => setIsAuthenticated(false)}
              className="w-full px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {activeTab === 'dashboard' && 'Dashboard'}
            {activeTab === 'payments' && 'Payment Records'}
            {activeTab === 'students' && 'Student Fee Management'}
            {activeTab === 'reports' && 'Financial Reports'}
          </h1>
        </div>

        <div>
        {activeTab === 'dashboard' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 font-medium">Total Collected</h3>
                  <FontAwesomeIcon icon={faMoneyBillWave} className="text-green-600 text-xl" />
                </div>
                <div className="text-3xl font-bold text-green-600">KES {feeStats.totalCollected.toLocaleString()}</div>
                <p className="text-sm text-gray-500 mt-1">This semester</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 font-medium">Pending</h3>
                  <FontAwesomeIcon icon={faExclamationTriangle} className="text-orange-600 text-xl" />
                </div>
                <div className="text-3xl font-bold text-orange-600">KES {feeStats.pendingPayments.toLocaleString()}</div>
                <p className="text-sm text-gray-500 mt-1">Outstanding</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 font-medium">Total Students</h3>
                  <FontAwesomeIcon icon={faUsers} className="text-green-600 text-xl" />
                </div>
                <div className="text-3xl font-bold text-green-600">{feeStats.totalStudents}</div>
                <p className="text-sm text-gray-500 mt-1">Enrolled</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 font-medium">Defaulters</h3>
                  <FontAwesomeIcon icon={faExclamationTriangle} className="text-red-600 text-xl" />
                </div>
                <div className="text-3xl font-bold text-red-600">{feeStats.defaulters}</div>
                <p className="text-sm text-gray-500 mt-1">Need follow-up</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Recent Payments</h3>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2">
                  <FontAwesomeIcon icon={faDownload} />
                  Export Report
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentPayments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-semibold">{payment.studentId}</td>
                        <td className="px-6 py-4">{payment.name}</td>
                        <td className="px-6 py-4 font-bold text-green-600">KES {payment.amount.toLocaleString()}</td>
                        <td className="px-6 py-4 text-gray-500">{payment.date}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            payment.status === 'Completed' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="mb-6">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search by student ID or name..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                  />
                </div>
                <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                  Search
                </button>
              </div>
            </div>
            <p className="text-gray-600">Payment records and transaction history will be displayed here.</p>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600">Student fee management interface will be displayed here.</p>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600">Financial reports and analytics will be displayed here.</p>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}

export default FeeAdmin
