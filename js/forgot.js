document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form');
    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const email = document.querySelector('#email').value;
        const hCaptchaAnswer = document.getElementById('hCaptchaAnswer').value;

        if (!hCaptchaAnswer) return showWarning('Please complete the captcha!');
        if (!email) return showWarning('Please enter a valid email address.');

        if (!await postJSON('/forgot', { email, hCaptchaAnswer }, 'An error occurred while sending the reset link.')) return;

        form.innerHTML = `
            <div class="text-center">
                <p class="text-sm text-secondary">A password reset link has been sent to your email address.</p>
                <button id="resendButton" class="btn btn-card">Resend</button>
            </div>
        `;
        document.querySelector('#resendButton').addEventListener('click', function (event) {
            event.preventDefault();
            window.location.href = '/forgot';
        });
    });
});
