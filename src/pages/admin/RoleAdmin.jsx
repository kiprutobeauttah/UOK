import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faShieldAlt,
  faUserShield,
  faKey,
  faPlus,
  faEdit,
  faTrash
} from '@fortawesome/free-solid-svg-icons'
import AdminAuth from '../../components/AdminAuth'

function RoleAdmin({ onNavigateBack }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')

  const credentials = {
    id: 'ROLE001',
    password: 'role@2025',
    securityCode: 'ROLE999'
  }

  if (!isAuthenticated) {
    return (
      <AdminAuth 
        onAuthenticate={setIsAuthenticated}
        moduleName="Role Admin"
        themeColor="indigo"
        credentials={credentials}
      />
    )
  }

  const roleStats = {
    totalRoles: 12,
    activeUsers: 1450,
    permissions: 45,
    customRoles: 5
  }

  const roles = [
    { id: 1, name: 'Super Admin', users: 3, permissions: 45, status: 'Active' },
    { id: 2, name: 'CMS Admin', users: 5, permissions: 25, status: 'Active' },
    { id: 3, name: 'Fee Admin', users: 8, permissions: 15, status: 'Active' },
    { id: 4, name: 'Faculty', users: 180, permissions: 20, status: 'Active' },
    { id: 5, name: 'Student', users: 1250, permissions: 10, status: 'Active' }
  ]

  const permissions = [
    { id: 1, name: 'Manage Users', category: 'User Management', description: 'Create, edit, delete users' },
    { id: 2, name: 'Manage Content', category: 'Content', description: 'Create and edit website content' },
    { id: 3, name: 'View Reports', category: 'Reports', description: 'Access system reports' },
    { id: 4, name: 'Manage Fees', category: 'Finance', description: 'Handle fee payments and records' }
  ]

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-600 text-white min-h-screen">
        <div className="p-6">
          <div className="mb-8">
            <h2 className="text-xl font-bold">Role Admin</h2>
            <p className="text-xs text-white/80">Access Control</p>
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
              onClick={() => setActiveTab('roles')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTab === 'roles' 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              Manage Roles
            </button>
            <button
              onClick={() => setActiveTab('permissions')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTab === 'permissions' 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              Permissions
            </button>
            <button
              onClick={() => setActiveTab('assignments')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTab === 'assignments' 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              User Assignments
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
            {activeTab === 'roles' && 'Role Management'}
            {activeTab === 'permissions' && 'Permission Management'}
            {activeTab === 'assignments' && 'User Role Assignments'}
          </h1>
        </div>

        <div>
        {activeTab === 'dashboard' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 font-medium">Total Roles</h3>
                  <FontAwesomeIcon icon={faShieldAlt} className="text-indigo-600 text-xl" />
                </div>
                <div className="text-4xl font-bold text-indigo-600">{roleStats.totalRoles}</div>
                <p className="text-sm text-gray-500 mt-1">System roles</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 font-medium">Active Users</h3>
                  <FontAwesomeIcon icon={faUserShield} className="text-indigo-600 text-xl" />
                </div>
                <div className="text-4xl font-bold text-indigo-600">{roleStats.activeUsers}</div>
                <p className="text-sm text-gray-500 mt-1">With roles</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 font-medium">Permissions</h3>
                  <FontAwesomeIcon icon={faKey} className="text-indigo-600 text-xl" />
                </div>
                <div className="text-4xl font-bold text-indigo-600">{roleStats.permissions}</div>
                <p className="text-sm text-gray-500 mt-1">Available</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 font-medium">Custom Roles</h3>
                  <FontAwesomeIcon icon={faShieldAlt} className="text-indigo-600 text-xl" />
                </div>
                <div className="text-4xl font-bold text-indigo-600">{roleStats.customRoles}</div>
                <p className="text-sm text-gray-500 mt-1">User-defined</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">System Roles</h3>
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center gap-2">
                    <FontAwesomeIcon icon={faPlus} />
                    New Role
                  </button>
                </div>
                <div className="space-y-3">
                  {roles.map((role) => (
                    <div key={role.id} className="border rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <FontAwesomeIcon icon={faShieldAlt} className="text-indigo-600 text-xl" />
                          <div>
                            <h4 className="font-bold text-gray-900">{role.name}</h4>
                            <p className="text-sm text-gray-500">{role.users} users • {role.permissions} permissions</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="text-green-600 hover:text-green-800">
                            <FontAwesomeIcon icon={faEdit} />
                          </button>
                          <button className="text-red-600 hover:text-red-800">
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        {role.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Permissions</h3>
                <div className="space-y-3">
                  {permissions.map((perm) => (
                    <div key={perm.id} className="border-l-4 border-indigo-600 pl-4 py-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-gray-900">{perm.name}</h4>
                          <p className="text-sm text-gray-500">{perm.description}</p>
                          <span className="text-xs text-indigo-600 font-semibold">{perm.category}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'roles' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600">Role management interface will be displayed here.</p>
          </div>
        )}

        {activeTab === 'permissions' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600">Permission management interface will be displayed here.</p>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600">Role assignment interface will be displayed here.</p>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}

export default RoleAdmin
