// Common functions for admin pages

// Sign out function
function signOut() {
  if (confirm('Are you sure you want to sign out?')) {
    // Clear any stored session data
    localStorage.removeItem('adminUser');
    sessionStorage.clear();
    
    // Redirect to admin login page
    window.location.href = 'admin.html';
  }
}

// Load user info
function loadUserInfo() {
  const userNameElement = document.getElementById('userName');
  if (userNameElement) {
    // Check if user data exists in localStorage
    const adminUser = localStorage.getItem('adminUser');
    if (adminUser) {
      try {
        const userData = JSON.parse(adminUser);
        userNameElement.textContent = userData.name || 'Admin User';
      } catch (e) {
        userNameElement.textContent = 'Admin User';
      }
    } else {
      userNameElement.textContent = 'Admin User';
    }
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  loadUserInfo();
});
