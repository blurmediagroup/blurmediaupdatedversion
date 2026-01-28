// Local Storage Management for Blur Media Group
// This replaces backend API calls with client-side storage

const STORAGE_KEYS = {
  USERS: 'blurmedia_users',
  AUTH: 'blurmedia_auth',
  SESSION: 'blurmedia_session'
};

// Hardcoded admin credentials (complex password)
const ADMIN_CREDENTIALS = {
  username: 'admin@blurmedia',
  password: 'BlurMedia2026!@#$SecurePass'
};

// Session expiry time (15 days in milliseconds)
const SESSION_EXPIRY = 15 * 24 * 60 * 60 * 1000;

// ============= Authentication Functions =============

export const login = (username, password) => {
  try {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const session = {
        authenticated: true,
        username: username,
        loginTime: new Date().toISOString(),
        expiryTime: new Date(Date.now() + SESSION_EXPIRY).toISOString()
      };
      
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
      return { success: true, message: 'Login successful' };
    }
    return { success: false, error: 'Invalid credentials' };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: 'An error occurred during login' };
  }
};

export const logout = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    return { success: true };
  } catch (error) {
    console.error('Logout error:', error);
    return { success: false, error: 'An error occurred during logout' };
  }
};

export const isAuthenticated = () => {
  try {
    const sessionData = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (!sessionData) return false;
    
    const session = JSON.parse(sessionData);
    const now = new Date().toISOString();
    
    // Check if session is expired
    if (now > session.expiryTime) {
      logout();
      return false;
    }
    
    return session.authenticated === true;
  } catch (error) {
    console.error('Auth check error:', error);
    return false;
  }
};

export const getSession = () => {
  try {
    const sessionData = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (!sessionData) return null;
    return JSON.parse(sessionData);
  } catch (error) {
    console.error('Get session error:', error);
    return null;
  }
};

// ============= User Data Functions =============

export const saveUserData = (userData) => {
  try {
    // Get existing users
    const existingUsers = getAllUsers();
    
    // Add timestamp
    const userWithTimestamp = {
      ...userData,
      timestamp: new Date().toISOString(),
      id: Date.now() // Add unique ID
    };
    
    // Add new user to array
    existingUsers.push(userWithTimestamp);
    
    // Save back to localStorage
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(existingUsers));
    
    console.log('User data saved to localStorage:', userWithTimestamp);
    return { success: true, message: 'User data saved successfully', data: userWithTimestamp };
  } catch (error) {
    console.error('Error saving user data:', error);
    return { success: false, error: 'Failed to save user data' };
  }
};

export const getAllUsers = () => {
  try {
    const usersData = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!usersData) return [];
    
    const users = JSON.parse(usersData);
    // Sort by timestamp (newest first)
    return users.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

export const deleteUser = (userId) => {
  try {
    const users = getAllUsers();
    const filteredUsers = users.filter(user => user.id !== userId);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(filteredUsers));
    return { success: true, message: 'User deleted successfully' };
  } catch (error) {
    console.error('Error deleting user:', error);
    return { success: false, error: 'Failed to delete user' };
  }
};

export const clearAllUsers = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.USERS);
    return { success: true, message: 'All users cleared successfully' };
  } catch (error) {
    console.error('Error clearing users:', error);
    return { success: false, error: 'Failed to clear users' };
  }
};

// ============= Export/Import Functions =============

export const exportUsersToCSV = () => {
  try {
    const users = getAllUsers();
    if (users.length === 0) return { success: false, error: 'No users to export' };
    
    // Define CSV headers
    const headers = [
      'first_name', 'last_name', 'brand_name', 'email', 'phone',
      'contentTypes', 'otherContentType', 'videoQuantity', 'customQuantity',
      'budget', 'otherBudget', 'notes', 'timestamp'
    ];
    
    // Helper function to escape CSV fields
    const escapeCSV = (field) => {
      if (field == null) return '';
      const str = String(field);
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };
    
    // Create CSV content
    const csvRows = [headers.join(',')];
    
    users.forEach(user => {
      const row = headers.map(header => {
        let value = user[header] || '';
        // Handle array contentTypes
        if (header === 'contentTypes' && Array.isArray(value)) {
          value = value.join(';');
        }
        return escapeCSV(value);
      });
      csvRows.push(row.join(','));
    });
    
    const csvContent = csvRows.join('\n');
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `blurmedia_users_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    return { success: true, message: 'CSV exported successfully' };
  } catch (error) {
    console.error('Export error:', error);
    return { success: false, error: 'Failed to export CSV' };
  }
};

// ============= Statistics Functions =============

export const getUserStats = () => {
  try {
    const users = getAllUsers();
    
    const stats = {
      total: users.length,
      thisMonth: 0,
      thisWeek: 0,
      today: 0
    };
    
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    
    users.forEach(user => {
      const userDate = new Date(user.timestamp);
      if (userDate >= startOfMonth) stats.thisMonth++;
      if (userDate >= startOfWeek) stats.thisWeek++;
      if (userDate >= startOfDay) stats.today++;
    });
    
    return stats;
  } catch (error) {
    console.error('Stats error:', error);
    return { total: 0, thisMonth: 0, thisWeek: 0, today: 0 };
  }
};
