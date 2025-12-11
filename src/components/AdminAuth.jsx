import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faUser, 
  faLock, 
  faShieldAlt
} from '@fortawesome/free-solid-svg-icons'

function AdminAuth({ onAuthenticate, moduleName, themeColor, credentials }) {
  const [adminId, setAdminId] = useState('')
  const [password, setPassword] = useState('')
  const [securityCode, setSecurityCode] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (
      adminId === credentials.id && 
      password === credentials.password && 
      securityCode === credentials.securityCode
    ) {
      onAuthenticate(true)
    } else {
      setError('Invalid credentials or security code')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[500px]">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className={`inline-block p-4 rounded-full mb-4 bg-${themeColor}-100`}>
            <FontAwesomeIcon icon={faShieldAlt} className={`text-5xl text-${themeColor}-600`} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{moduleName}</h2>
          <p className="text-gray-600">Additional authentication required</p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 border-t-4" style={{ borderColor: `var(--${themeColor}-600)` }}>
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-gray-700 font-medium mb-2">Admin ID</label>
              <div className="relative">
                <FontAwesomeIcon icon={faUser} className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text" 
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500"
                  placeholder="Enter admin ID"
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
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500"
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Security Code</label>
              <div className="relative">
                <FontAwesomeIcon icon={faShieldAlt} className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text" 
                  value={securityCode}
                  onChange={(e) => setSecurityCode(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500"
                  placeholder="Enter security code"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-3 rounded-lg text-white font-semibold transition"
              style={{ backgroundColor: `var(--${themeColor}-600)` }}
            >
              Authenticate
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-center text-gray-600 text-sm">
              <strong>Test Credentials:</strong><br />
              ID: {credentials.id} | Pass: {credentials.password} | Code: {credentials.securityCode}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminAuth
