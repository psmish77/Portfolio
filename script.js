// Piyush Mishra Portfolio Interactions

document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initThemeToggle();
  initMobileMenu();
  initSkillsTabs();
  initScrollSpy();
  initContactForm();
  initBackToTop();
});

// 1. Typewriter Effect
function initTypewriter() {
  const textElement = document.getElementById('typed-text');
  if (!textElement) return;

  const words = [
    'Software Developer',
    'AI/ML Enthusiast',
    'Cybersecurity Analyst'
  ];
  
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Erase character
      textElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      // Type character
      textElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 150;
    }

    // Determine transitions
    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at the end of the word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      // Move to next word
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  // Start typing
  type();
}

// 2. Light / Dark Theme Toggle
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  // Retrieve saved theme or default to system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  let currentTheme = savedTheme || (systemPrefersLight ? 'light' : 'dark');
  
  // Apply initial theme
  if (currentTheme === 'light') {
    document.body.setAttribute('data-theme', 'light');
  }

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyLight = document.body.getAttribute('data-theme') === 'light';
    const nextTheme = isCurrentlyLight ? 'dark' : 'light';
    
    if (nextTheme === 'light') {
      document.body.setAttribute('data-theme', 'light');
    } else {
      document.body.removeAttribute('data-theme');
    }
    
    localStorage.setItem('theme', nextTheme);
  });
}

// 3. Mobile Navigation Menu
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Change menu icon between bars and close X
    const icon = menuBtn.querySelector('i');
    if (icon.classList.contains('fa-bars')) {
      icon.classList.replace('fa-bars', 'fa-xmark');
    } else {
      icon.classList.replace('fa-xmark', 'fa-bars');
    }
  });

  // Close mobile menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const icon = menuBtn.querySelector('i');
      if (icon) {
        icon.classList.replace('fa-xmark', 'fa-bars');
      }
    });
  });
}

// 4. Skills Tab Navigation & Animation
function initSkillsTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.skills-pane');

  // Helper to animate progress bars in a specific pane
  function animateProgressBars(pane) {
    const progressBars = pane.querySelectorAll('.skill-progress');
    progressBars.forEach(bar => {
      const widthValue = bar.getAttribute('data-width') || '0%';
      bar.style.width = widthValue;
    });
  }

  // Trigger progress bar animations for active tab initially
  const initialActivePane = document.querySelector('.skills-pane.active');
  if (initialActivePane) {
    // Add small delay to ensure rendering completes
    setTimeout(() => animateProgressBars(initialActivePane), 150);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-target');
      
      // Toggle active classes on buttons
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Toggle active classes on panes
      panes.forEach(pane => {
        if (pane.id === targetId) {
          pane.classList.add('active');
          animateProgressBars(pane);
        } else {
          pane.classList.remove('active');
          // Optional: reset width so it animates again when tab is clicked
          pane.querySelectorAll('.skill-progress').forEach(bar => {
            bar.style.width = '0%';
          });
        }
      });
    });
  });

  // IntersectionObserver to animate progress bars when Skills section comes into view
  const skillsSection = document.getElementById('skills');
  if (skillsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentActivePane = document.querySelector('.skills-pane.active');
          if (currentActivePane) {
            animateProgressBars(currentActivePane);
          }
          observerInstance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(skillsSection);
  }
}

// 5. Scroll Spy Navigation Highlight
function initScrollSpy() {
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links .nav-item');

  window.addEventListener('scroll', () => {
    let currentSectionId = 'home';
    const scrollPosition = window.scrollY + 100; // offset for sticky header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      const link = item.querySelector('a');
      if (link && link.getAttribute('href') === `#${currentSectionId}`) {
        item.classList.add('active');
      }
    });

    // Add visual shadow to navbar when scrolled
    const navbar = document.getElementById('navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    }
  });
}

// 6. Contact Form Validation and Submission Simulation
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusElement = document.getElementById('form-status');
  
  if (!form || !statusElement) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic Validation
    if (!name || !email || !subject || !message) {
      showStatus('Please fill in all fields.', 'error');
      return;
    }

    // Submit Simulation
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn.innerHTML;
    
    // Disable and loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
    statusElement.style.display = 'none';

    setTimeout(() => {
      // Success feedback
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
      
      showStatus(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
      form.reset();

      // Reset progress bars in inactive skill panes
      document.querySelectorAll('.skills-pane:not(.active) .skill-progress').forEach(bar => {
        bar.style.width = '0%';
      });
    }, 1800);
  });

  function showStatus(msg, type) {
    statusElement.textContent = msg;
    statusElement.className = `form-status ${type}`;
    statusElement.style.display = 'block';
    
    // Auto hide warning/success after 5s
    setTimeout(() => {
      statusElement.style.display = 'none';
    }, 5000);
  }
}

// 7. Back To Top
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.style.display = 'flex';
      // Fade in effect
      backToTopBtn.style.opacity = '1';
    } else {
      backToTopBtn.style.opacity = '0';
      setTimeout(() => {
        if (window.scrollY <= 400) {
          backToTopBtn.style.display = 'none';
        }
      }, 300);
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
