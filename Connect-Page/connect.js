
// Add this to initialize the hamburger menu
document.addEventListener('DOMContentLoaded', function () {
  const hamburgerButton = document.querySelector('.navbar-toggle');
  const navbarLinks = document.querySelector('.navbar-links');

  if (hamburgerButton) {
    hamburgerButton.addEventListener('click', () => {
      hamburgerButton.classList.toggle('active');
      navbarLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const menuLinks = document.querySelectorAll('.navbar-links li a');
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerButton.classList.remove('active');
        navbarLinks.classList.remove('active');
      });
    });
  }
});