// API Configuration
const API_BASE_URL = '/api';

// Helper function to get token
function getToken() {
  return localStorage.getItem('token');
}

// Helper function to get user
function getUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

// API Helper Class
class API {
  static async request(endpoint, method = 'GET', data = null, requiresAuth = false) {
    const url = `${API_BASE_URL}${endpoint}`;
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    // Add auth token if required
    if (requiresAuth) {
      const token = getToken();
      if (token) {
        options.headers['Authorization'] = `Bearer ${token}`;
      }
    }

    // Add body for POST/PUT requests
    if (data && (method === 'POST' || method === 'PUT')) {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, options);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong');
      }

      return result;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth endpoints
  static async register(userData) {
    return this.request('/auth/register', 'POST', userData, false);
  }

  static async login(email, password) {
    return this.request('/auth/login', 'POST', { email, password }, false);
  }

  static async logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return { success: true };
  }

  static async getCurrentUser() {
    return this.request('/auth/me', 'GET', null, true);
  }

  // Booking endpoints
  static async createBooking(bookingData) {
    const user = getUser();
    const data = {
      ...bookingData,
      userId: user ? user.id : null
    };
    return this.request('/bookings', 'POST', data, false);
  }

  static async getMyBookings() {
    return this.request('/bookings', 'GET', null, true);
  }

  static async getBooking(id) {
    return this.request(`/bookings/${id}`, 'GET', null, true);
  }

  // Contact endpoints
  static async submitContact(contactData) {
    return this.request('/contact', 'POST', contactData, false);
  }
}

// Helper functions for UI
function saveAuthData(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

function clearAuthData() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

function isAuthenticated() {
  return !!getToken();
}

// Show alert message
function showAlert(message, type = 'info') {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 5px;
    z-index: 10000;
    animation: slideIn 0.3s ease;
    background-color: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
    color: white;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  `;
  alertDiv.textContent = message;
  
  document.body.appendChild(alertDiv);
  
  setTimeout(() => {
    alertDiv.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => alertDiv.remove(), 300);
  }, 3000);
}

// Add CSS for animations if not already present
if (!document.getElementById('alert-styles')) {
  const style = document.createElement('style');
  style.id = 'alert-styles';
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

