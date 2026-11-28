document.addEventListener('DOMContentLoaded', async function () {
    const token = new URLSearchParams(window.location.search).get('token');
    if (!token) return showWarning('Invalid verification link.');

    try {
        const response = await fetch(API + '/verification?token=' + encodeURIComponent(token));
        const data = await response.json();
        if (!data.jwt) return showWarning('Verification failed. Please try again later.');
        localStorage.setItem('jwt', data.jwt);
        window.location.href = '/dashboard';
    } catch (error) {
        console.error('Error:', error);
        showWarning('An error occurred during verification. Please try again later.');
    }
});
