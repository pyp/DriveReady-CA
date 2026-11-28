document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form');
    const token = new URLSearchParams(window.location.search).get('token');

    if (!token) return showWarning('Invalid or missing token.');

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const password = document.querySelector('#password').value;
        if (password !== document.querySelector('#confirm_password').value) return showWarning('Passwords do not match!');
        if (!password) return showWarning('Please enter a valid password.');

        if (!await postJSON('/reset', { password, token }, 'An error occurred while resetting the password.')) return;

        form.innerHTML = `
            <div class="text-center">
                <h2 style="font-weight: 500;">Password Reset Successful</h2>
                <p class="text-sm text-secondary">Your password has been successfully reset. You can now login with your new password.</p>
                <br>
                <a href="/login" class="btn btn-card">Go to Login</a>
            </div>
        `;
    });
});
