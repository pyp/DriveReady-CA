document.addEventListener('DOMContentLoaded', function () {
    redirectIfLoggedIn();

    const registerForm = document.querySelector('form');
    registerForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const value = id => document.getElementById(id).value.trim();
        const email = value('email');
        const password = value('password');
        const hCaptchaAnswer = document.getElementById('hCaptchaAnswer').value;

        if (!hCaptchaAnswer) return showWarning('Please complete the captcha!');
        if (password !== value('confirm_password')) return showWarning('Passwords do not match!');
        if (!document.getElementById('terms').checked) return showWarning('You must accept the terms of service!');

        const body = { firstName: value('first_name'), lastName: value('last_name'), email, password, hCaptchaAnswer };
        const response = await postJSON('/register', body, 'An error occurred during registration.');
        if (!response) return;

        // Only returned when the backend runs with SKIP_EMAIL_VERIFICATION=1 (local development).
        const data = await response.json().catch(() => ({}));
        if (data.jwt) {
            localStorage.setItem('jwt', data.jwt);
            window.location.href = '/dashboard';
            return;
        }

        registerForm.innerHTML = `
            <div class="text-center">
                <p class="text-sm text-secondary">A confirmation email has been sent to your email address. Please check your email to complete the registration process.</p>
                <button id="resendButton" class="btn btn-card">Resend Email</button>
            </div>
        `;
        document.querySelector('#resendButton').addEventListener('click', async function (event) {
            event.preventDefault();
            if (await postJSON('/resend', { email }, 'An error occurred while resending the email.')) {
                showWarning('Confirmation email resent successfully!');
            }
        });
    });
});
