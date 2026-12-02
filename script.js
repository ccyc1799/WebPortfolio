// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});

// Back to Top Button
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTopButton.classList.toggle('active', window.scrollY > 300);
});

backToTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Dark and Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const icon = themeToggle.querySelector('i');

// Set initial theme
// Get theme preference
const currentTheme = localStorage.getItem('theme') || 'light';
document.body.setAttribute('data-theme', currentTheme);

if (currentTheme === 'dark') {
  icon.className = 'fas fa-sun';
} else {
  icon.className = 'fas fa-moon';
}

// Toggle theme
themeToggle.addEventListener('click', () => {
  const currentTheme = document.body.getAttribute('data-theme');
  let newTheme;

  if (currentTheme === 'dark') {
    newTheme = 'light';
  } else {
    newTheme = 'dark';
  }

  document.body.setAttribute('data-theme', newTheme);

  if (newTheme === 'dark') {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }

  localStorage.setItem('theme', newTheme);
});

// Form submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thanks for reaching out! I’ll take a look and follow up with you soon.');
    contactForm.reset();
  });
}

// Scroll animation
window.addEventListener('scroll', () => {
  document.querySelectorAll('.animate-on-scroll').forEach(element => {
    if (element.getBoundingClientRect().top < window.innerHeight - 100) {
      element.classList.add('show');
    }
  });
});

// Initialize elements to animate
document.querySelectorAll('.about-description, .timeline-item, .skill-card, .skill-cardsmall, .project-card, .achievement-card, .contact-card, .contact-form-frame').forEach(el => {
  el.classList.add('animate-on-scroll');
});

