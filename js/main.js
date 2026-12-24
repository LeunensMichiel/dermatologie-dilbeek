const notification = document.querySelector('.notification');
const notificationButton = document.querySelector('#notification-close');

notificationButton.addEventListener('click', () => {
  notification.classList.add('notification--hidden');
});

// Show the notice once, after the visitor has scrolled past half a screen.
const showNotification = () => {
  if (window.scrollY < window.innerHeight / 2) return;

  window.removeEventListener('scroll', showNotification);
  setTimeout(() => {
    notification.classList.remove('notification--hidden');
  }, 500);
};

window.addEventListener('scroll', showNotification, { passive: true });
