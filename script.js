document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('nav');
  const menuButton = document.querySelector('.menu-toggle');
  const welcomeMessage = document.getElementById('welcome-message');
  const infoPanel = document.getElementById('interactive-panel');
  const toggleButton = document.querySelector('[data-action="toggle-info"]');
  const detailButtons = document.querySelectorAll('.book-card button, .book-card .btn-bible');
  const year = document.getElementById('year');

  const getCurrentUser = () => {
    try {
      return JSON.parse(localStorage.getItem('currentUser') || 'null');
    } catch (error) {
      return null;
    }
  };

  const authorizeRole = (requiredRole) => {
    if (!requiredRole) return;
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== requiredRole) {
      const displayName = currentUser?.fullName || currentUser?.name || 'Guest';
      const roleLabel = requiredRole === 'worker' ? 'workers' : requiredRole;
      document.body.innerHTML = `
        <main class="access-denied">
          <section class="error-card">
            <h1>Bruh</h1>
            <p>Sorry ${displayName}, this page is reserved for ${roleLabel} only.</p>
            <p>Please <a href="login.html">sign in</a> with the correct role to continue.</p>
          </section>
        </main>
      `;
      window.setTimeout(() => {
        window.location.href = 'login.html';
      }, 5000);
    }
  };

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  document.querySelectorAll('.dropdown').forEach((dropdown) => {
    dropdown.addEventListener('click', (event) => {
      if (window.innerWidth <= 900) {
        event.preventDefault();
        dropdown.classList.toggle('open');
      }
    });
  });

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (welcomeMessage) {
    const hour = new Date().getHours();
    let greeting = 'Good evening';

    if (hour < 12) greeting = 'Good morning';
    else if (hour < 17) greeting = 'Good afternoon';

    welcomeMessage.textContent = `${greeting}! We are glad you are here, God Bless you`;
  }

  try {
    const currentUser = getCurrentUser();
    if (currentUser && (currentUser.fullName || currentUser.name)) {
      const displayName = currentUser.fullName || currentUser.name;
      const roleBadge = currentUser.role ? ` (${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)})` : '';
      const brand = document.querySelector('header .brand');
      if (brand && !document.getElementById('user-badge')) {
        const userBadge = document.createElement('div');
        userBadge.id = 'user-badge';
        userBadge.innerHTML = `<span class="user-display">Hello, ${displayName}${roleBadge}</span> <button id="logout-btn" class="btn-logout">Logout</button>`;
        brand.appendChild(userBadge);

        const logoutBtn = document.getElementById('logout-btn');
        logoutBtn.addEventListener('click', () => {
          localStorage.removeItem('currentUser');
          window.location.href = 'index.html';
        });
      }

      if (welcomeMessage) {
        welcomeMessage.textContent = `Welcome back, ${displayName}!`;
      }
    }
  } catch (e) {
    // ignore JSON parse errors
  }

  if (document.body) {
    authorizeRole(document.body.dataset.requiredRole);
  }

  if (toggleButton && infoPanel) {
    toggleButton.addEventListener('click', () => {
      infoPanel.classList.toggle('active');
      toggleButton.textContent = infoPanel.classList.contains('active')
        ? 'Hide encouragement'
        : 'Reveal today\'s encouragement';
    });
  }

  detailButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const cardTitle = button.closest('.book-card')?.querySelector('h3')?.textContent || 'this resource';
      const message = `You selected ${cardTitle}. More details will be available soon.`;
      const status = document.getElementById('resource-status');
      if (status) {
        status.textContent = message;
      } else {
        window.alert(message);
      }
    });
  });
});
