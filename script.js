document.addEventListener('DOMContentLoaded', () => {
  // ═══ MOBILE NAV MENU TOGGLE ═══
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const menuBackdrop = document.getElementById('menuBackdrop');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMenu() {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    menuBackdrop.classList.toggle('active');
    
    // Prevent scrolling when mobile menu is open
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  function closeMenu() {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    menuBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', toggleMenu);
  menuBackdrop.addEventListener('click', closeMenu);

  // Close menu when navigation links are clicked
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });


  // ═══ SCROLL TO TOP BUTTON ═══
  const scrollUpBtn = document.getElementById('scrollUpBtn');

  // Listen to window scroll events to show/hide the scroll-to-top button
  window.addEventListener('scroll', () => {
    // If user has scrolled down more than 400 pixels, show button
    if (window.scrollY > 400) {
      scrollUpBtn.style.opacity = '1';
      scrollUpBtn.style.pointerEvents = 'auto';
    } else {
      scrollUpBtn.style.opacity = '0.3'; // Keep it slightly visible or change to hidden if desired
    }
  });

  // Scroll to top animation
  scrollUpBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
