document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const closeBtn = document.getElementById('closeBtn');
  const sideMenu = document.getElementById('sideMenu');
  const themeToggle = document.getElementById('themeToggle');
  const profileAvatar = document.getElementById('profileAvatar');
  const profileUsername = document.getElementById('profileUsername');
  const profileEmail = document.getElementById('profileEmail');
  const signOutButton = document.getElementById('signOutButton');

  if (menuBtn) menuBtn.addEventListener('click', () => sideMenu?.classList.add('open'));
  if (closeBtn) closeBtn.addEventListener('click', () => sideMenu?.classList.remove('open'));
  if (themeToggle) {
    themeToggle.addEventListener('change', () => {
      if (themeToggle.checked) {
        document.body.classList.add('light-mode');
      } else {
        document.body.classList.remove('light-mode');
      }
    });
  }

  const savedUsername = localStorage.getItem('gamerUsername') || '';
  const savedEmail = localStorage.getItem('gamerEmail') || '';
  const savedAvatar = localStorage.getItem('gamerAvatar') || '';

  if (!savedUsername || !savedEmail) {
    window.location.href = 'signin.html';
    return;
  }

  profileUsername.textContent = savedUsername;
  profileEmail.textContent = savedEmail;
  profileAvatar.src = savedAvatar || '../images/placeholder.jpg';
  profileAvatar.alt = `${savedUsername}'s avatar`;

  signOutButton?.addEventListener('click', () => {
    localStorage.removeItem('gamerUsername');
    localStorage.removeItem('gamerEmail');
    localStorage.removeItem('gamerAvatar');
    window.location.href = 'access.html';
  });
});
