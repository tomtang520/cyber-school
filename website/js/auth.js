// Login/Signup Modal
function openLoginModal() { document.getElementById('loginModal').classList.add('active'); } function openSignupModal() { document.getElementById('signupModal').classList.add('active'); } function closeLoginModal() { document.getElementById('loginModal').classList.remove('active'); } function closeSignupModal() { document.getElementById('signupModal').classList.remove('active'); }

// Form validation
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const inputs = form.querySelectorAll('input');
        if (inputs[0].value === '' || inputs[1].value === '') {
            alert('Please fill both fields');
            return;
        }
        // Basic validation
        if (form.id === 'loginForm' && !inputs[0].value.includes('@')) {
            alert('Please use valid email format');
            return;
        }
        // Simulated API call
        showSuccessMessage(form, form.id === 'signupForm' ? 'Signup successful!' : 'Login successful!');
    });
});

// Success message
function showSuccessMessage(form, message) {
    const success = document.createElement('div');
    success.className = 'success-message';
    success.textContent = message;
    form.parentElement.appendChild(success);
    setTimeout(() => {
        success.remove();
        form.reset();
        form.classList.remove('active');
    }, 2000);
}

// Close modals on backdrop click
document.getElementById('modal-backdrop').addEventListener('click', function() {
    document.querySelectorAll('.modal').forEach(modal => {
        if (modal.classList.contains('active')) closeLoginModal();
    });
});