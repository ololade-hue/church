document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const message = document.getElementById('form-message');

  if (!form || !message) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const firstName = document.getElementById('first-name').value.trim();
    const lastName = document.getElementById('last-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const role = document.getElementById('role') ? document.getElementById('role').value : 'member';

    if (!firstName || !lastName || !email || !password) {
      message.textContent = 'Please enter your first name, last name, email, and password.';
      message.className = 'form-message error';
      return;
    }

    if (password.length < 4) {
      message.textContent = 'Password must be at least 4 characters long.';
      message.className = 'form-message error';
      return;
    }

    const titleCase = (value) => value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
    const fullName = `${titleCase(firstName)} ${titleCase(lastName)}`;

    const user = {
      firstName: titleCase(firstName),
      lastName: titleCase(lastName),
      fullName,
      email,
      role,
    };

    try {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } catch (e) {
      console.warn('Could not persist user to localStorage', e);
    }

    message.textContent = `Welcome back, ${fullName}! Redirecting...`;
    message.className = 'form-message success';
    form.reset();

    window.setTimeout(() => {
      if (role === 'worker') {
        window.location.href = 'workers.html';
      } else {
        window.location.href = 'index.html';
      }
    }, 1000);
  });
});
