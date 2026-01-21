// Login JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('error-message');

    // Set default role from sessionStorage if available
    const selectedRole = sessionStorage.getItem('selectedRole');
    if (selectedRole) {
        const roleSelect = document.getElementById('role');
        roleSelect.value = selectedRole;
    }

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const role = document.getElementById('role').value;
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        // Clear previous error message
        errorMessage.style.display = 'none';

        // Validation
        if (!role || !username || !password) {
            showError('Please fill in all fields.');
            return;
        }

        if (username.length < 3) {
            showError('Username must be at least 3 characters long.');
            return;
        }

        if (password.length < 6) {
            showError('Password must be at least 6 characters long.');
            return;
        }

        // Simulate login success
        simulateLogin(role, username, password);
    });

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';

        // Auto-hide error after 5 seconds
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 5000);
    }

    function simulateLogin(role, username, password) {
        // For demo purposes, accept any credentials
        // In a real application, this would be replaced with actual authentication

        // Show success message briefly
        errorMessage.style.display = 'block';
        errorMessage.style.color = '#27ae60';
        errorMessage.style.backgroundColor = '#d5f5e3';
        errorMessage.style.borderLeftColor = '#27ae60';
        errorMessage.textContent = 'Login successful! Redirecting...';

        // Redirect to dashboard after delay
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }
});