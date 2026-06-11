// Theme Toggle
document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const sunIcon = document.getElementById('sun-icon');
  const moonIcon = document.getElementById('moon-icon');
  
  // Function to update icons
  function updateIcons(theme) {
    if (theme === 'light') {
      sunIcon.classList.add('hidden');
      moonIcon.classList.remove('hidden');
    } else {
      sunIcon.classList.remove('hidden');
      moonIcon.classList.add('hidden');
    }
  }
  
  // Initialize theme from localStorage or default to light
  const currentTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', currentTheme);
  updateIcons(currentTheme);
  
  // Theme toggle functionality
  themeToggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcons(newTheme);
    
    // Add animation
    themeToggle.style.transform = 'rotate(180deg)';
    setTimeout(() => {
      themeToggle.style.transform = 'rotate(0deg)';
    }, 300);
  });
  
  // Add smooth transition for theme toggle button
  themeToggle.style.transition = 'transform 300ms ease';
});

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = mobileMenu.querySelectorAll('a');

  // Toggle mobile menu
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Close menu when a link is clicked
  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('nav')) {
      mobileMenu.classList.remove('open');
    }
  });
});

// Smooth scroll behavior for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add animation to elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Add hover effects to project cards
document.querySelectorAll('.group').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-4px)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// Navbar scroll effect
let lastScrollTop = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > lastScrollTop && scrollTop > 100) {
    // Scrolling down
    navbar.style.transform = 'translateY(-100%)';
  } else {
    // Scrolling up
    navbar.style.transform = 'translateY(0)';
  }
  
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

navbar.style.transition = 'transform 300ms ease';

// Add active state to nav links based on scroll position
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    const scrollPosition = window.scrollY;
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(link => link.style.color = '#a1a1a5');
      const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
      if (activeLink) {
        activeLink.style.color = '#22d3ee';
      }
    }
  });
});

// Add interaction to skill badges
document.querySelectorAll('.skill-badge').forEach(badge => {
  badge.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.05) translateY(-2px)';
  });
  
  badge.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) translateY(0)';
  });
});

// Load animations for achievements
const achievementItems = document.querySelectorAll('.achievement-item');
achievementItems.forEach((item, index) => {
  item.style.animationDelay = `${index * 0.1}s`;
  item.style.animation = 'fadeIn 0.6s ease-out backwards';
});

// Typewriter effect for hero text (optional)
const heroHeading = document.querySelector('h1');
if (heroHeading) {
  const originalText = heroHeading.innerHTML;
  let index = 0;
  
  const typewriterEffect = () => {
    if (index <= originalText.length) {
      heroHeading.innerHTML = originalText.substring(0, index);
      index++;
      setTimeout(typewriterEffect, 30);
    }
  };
  
  // Uncomment below to enable typewriter effect
  // typewriterEffect();
}

// Particles effect (optional enhancement)
const createParticles = () => {
  const particles = document.createElement('div');
  particles.style.cssText = `
    position: fixed;
    pointer-events: none;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: -1;
  `;
  
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: 2px;
      height: 2px;
      background: rgba(6, 182, 212, 0.3);
      border-radius: 50%;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
    `;
    
    particles.appendChild(particle);
  }
  
  document.body.appendChild(particles);
};

// Uncomment to enable particle effect
// createParticles();

// Add smooth transitions to all elements
document.querySelectorAll('*').forEach(el => {
  el.style.transition = 'all 0.3s ease';
});

// Initialize on load
window.addEventListener('load', () => {
  // Add loaded class for animations
  document.body.classList.add('loaded');
  
  // Trigger animations
  document.querySelectorAll('section').forEach((section, index) => {
    setTimeout(() => {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }, index * 100);
  });
});

// Copy to clipboard functionality for contact info
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    alert('Copied to clipboard: ' + text);
  });
}

// Add console message
console.log('%c👋 Welcome to Mohammad Mehfooz\'s Portfolio!', 'color: #22d3ee; font-size: 16px; font-weight: bold;');
console.log('%cFeel free to reach out at: mohammadmehfooz9755@gmail.com', 'color: #a1a1a5; font-size: 12px;');
console.log('%cConnect on LinkedIn: linkedin.com/in/mohammadmehfooz9755', 'color: #a1a1a5; font-size: 12px;');
console.log('%cGitHub: github.com/mohammadmehfooz9755', 'color: #a1a1a5; font-size: 12px;');
