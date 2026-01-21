// Main JavaScript for index.html
function goToLogin(role) {
    // Store the selected role in sessionStorage for the login page
    sessionStorage.setItem('selectedRole', role);
    window.location.href = 'login.html';
}

// Optional: Add hover effects to portal buttons
document.addEventListener('DOMContentLoaded', function() {
    const portalButtons = document.querySelectorAll('.portal-btn');

    portalButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});