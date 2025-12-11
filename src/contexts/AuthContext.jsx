import { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'student' or 'staff'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem('auth_token');
    if (token) {
      authApi.getCurrentUser()
        .then(data => {
          setUser(data.user);
          setUserType(data.type);
        })
        .catch(() => {
          localStorage.removeItem('auth_token');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const loginStudent = async (student_id, password) => {
    const data = await authApi.studentLogin(student_id, password);
    localStorage.setItem('auth_token', data.token);
    setUser(data.user);
    setUserType('student');
    return data.user;
  };

  const loginStaff = async (staff_id, password) => {
    const data = await authApi.staffLogin(staff_id, password);
    localStorage.setItem('auth_token', data.token);
    setUser(data.user);
    setUserType('staff');
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    setUser(null);
    setUserType(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      userType, 
      loading, 
      loginStudent, 
      loginStaff, 
      logout,
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
