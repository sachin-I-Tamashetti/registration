const form = document.getElementById('registerForm');
const nameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');
const formMessage = document.getElementById('formMessage');

const strengthBar = document.getElementById('strengthBar');

function togglePassword() {
  passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
}

function checkPasswordStrength(password) {
  const bar = strengthBar.querySelector('::after');
  let strength = 0;

  if (password.length > 5) strength += 25;
  if (/[A-Z]/.test(password)) strength += 25;
  if (/[0-9]/.test(password)) strength += 25;
  if (/[\W]/.test(password)) strength += 25;

  strengthBar.style.setProperty('--strength', `${strength}%`);
  strengthBar.style.setProperty('--color', strength < 50 ? 'red' : strength < 75 ? 'orange' : 'green');
  strengthBar.innerHTML = `<div style="width:${strength}%; background:${strength < 50 ? 'red' : strength < 75 ? 'orange' : 'green'}; height:100%;"></div>`;
}

passwordInput.addEventListener('input', () => {
  checkPasswordStrength(passwordInput.value);
});

form.addEventListener('submit', function (e) {
  e.preventDefault();

  let isValid = true;
  nameError.textContent = '';
  emailError.textContent = '';
  passwordError.textContent = '';
  confirmError.textContent = '';
  formMessage.textContent = '';

  if (nameInput.value.trim().length < 3) {
    nameError.textContent = 'Name must be at least 3 characters';
    isValid = false;
  }

  if (!/\S+@\S+\.\S+/.test(emailInput.value)) {
    emailError.textContent = 'Please enter a valid email';
    isValid = false;
  }

  if (passwordInput.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters';
    isValid = false;
  }

  if (confirmInput.value !== passwordInput.value) {
    confirmError.textContent = 'Passwords do not match';
    isValid = false;
  }

  if (isValid) {
    formMessage.textContent = '✅ Registration successful!';
    form.reset();
    strengthBar.innerHTML = '';
    setTimeout(() => formMessage.textContent = '', 3000);
  }
});
