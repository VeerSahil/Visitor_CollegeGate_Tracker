document.addEventListener('DOMContentLoaded', () => {
    
    // Target the buttons
    const registerBtn = document.getElementById('register-btn');
    const dashboardBtn = document.getElementById('dashboard-btn');

    // Route to the registration form
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            window.location.href = 'pages/register.html';
        });
    }

    // Route to the security dashboard
    if (dashboardBtn) {
        dashboardBtn.addEventListener('click', () => {
            window.location.href = 'pages/dashboard.html';
        });
    }
});