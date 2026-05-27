const loginForm = document.querySelector('#loginForm');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const emailError = document.querySelector('#emailError');
const passwordError = document.querySelector('#passwordError');
const successMessage = document.querySelector('#successMessage');

const validators = {
  email(value) {
    if (!value.trim()) return 'Email is required.';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) return 'Enter a valid email address.';
    return '';
  },
  password(value) {
    if (!value) return 'Password is required.';
    if (value.length < 6) return 'Password must be at least 6 characters.';
    return '';
  },
};

function showError(input, messageElement, message) {
  messageElement.textContent = message;
  input.classList.toggle('invalid', Boolean(message));
}

function clearMessages() {
  emailError.textContent = '';
  passwordError.textContent = '';
  successMessage.textContent = '';
}

function validateField(input, messageElement, validator) {
  const message = validator(input.value);
  showError(input, messageElement, message);
  return !message;
}

emailInput.addEventListener('input', () => {
  validateField(emailInput, emailError, validators.email);
  successMessage.textContent = '';
});

passwordInput.addEventListener('input', () => {
  validateField(passwordInput, passwordError, validators.password);
  successMessage.textContent = '';
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearMessages();

  const isEmailValid = validateField(emailInput, emailError, validators.email);
  const isPasswordValid = validateField(passwordInput, passwordError, validators.password);

  if (isEmailValid && isPasswordValid) {
    successMessage.textContent = 'Login successful. Redirecting...';
    loginForm.reset();
    setTimeout(() => {
      window.location.href = 'home.html';
    }, 800);
  }
});

loginForm.addEventListener('reset', () => {
  clearMessages();
  emailInput.classList.remove('invalid');
  passwordInput.classList.remove('invalid');
});
