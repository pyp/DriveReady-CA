document.addEventListener('DOMContentLoaded', function () {
    redirectIfLoggedIn();

    document.querySelector('form').addEventListener('submit', async function (event) {
        event.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const hCaptchaAnswer = document.getElementById('hCaptchaAnswer').value;

        if (!hCaptchaAnswer) return showWarning('Please complete the captcha!');
        if (!email || !password) return showWarning('Email and password are required!');

        const response = await postJSON('/login', { email, password, hCaptchaAnswer }, 'An error occurred during login.');
        if (!response) return resetCaptcha();

        const data = await response.json();
        localStorage.setItem('jwt', data.jwt);
        showWarning('Login successful!');
        setTimeout(() => { window.location.href = '/dashboard'; }, 2000);
    });
});
