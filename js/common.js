// Shared helpers for the login, register, forgot, reset and verification pages.
const API = '/api'; // same origin in production; dev_server.py proxies it locally

let warningElement;

function showWarning(message) {
    if (!warningElement) {
        warningElement = document.createElement('div');
        warningElement.className = 'warning';
        document.body.appendChild(warningElement);
    }
    warningElement.textContent = message;
    warningElement.style.backgroundColor = 'white';
    warningElement.style.color = 'black';
    warningElement.style.opacity = 1;
    warningElement.style.visibility = 'visible';

    warningElement.classList.remove('slide');
    void warningElement.offsetWidth; // restart the slide animation
    warningElement.classList.add('slide');

    setTimeout(() => {
        warningElement.style.opacity = 0;
        warningElement.style.visibility = 'hidden';
    }, 3000);
}

// POSTs JSON; returns the response, or shows the server's error (or `fallback`) and returns null.
async function postJSON(path, body, fallback) {
    try {
        const response = await fetch(API + path, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        if (response.ok) return response;
        const errorData = await response.json().catch(() => ({}));
        showWarning('Error: ' + (errorData.error || fallback));
    } catch (error) {
        showWarning('Error: ' + error.message);
    }
    return null;
}

// Sends a user with a still-valid session straight to the dashboard.
async function redirectIfLoggedIn() {
    const jwt = localStorage.getItem('jwt');
    if (jwt == null) return;
    try {
        const response = await fetch(API + '/jwt', { headers: { 'Authorization': jwt } });
        if (response.ok) {
            window.location.href = '/dashboard';
        } else {
            localStorage.removeItem('jwt');
        }
    } catch (error) {
        console.error('Error validating JWT token:', error);
    }
}

// hCaptcha callback (data-callback="onCaptchaSolved").
window.onCaptchaSolved = function (token) {
    document.getElementById('hCaptchaAnswer').value = token;
};

function resetCaptcha() {
    document.getElementById('hCaptchaAnswer').value = '';
    if (window.hcaptcha) window.hcaptcha.reset();
}
