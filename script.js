/* ============================================
   GIFT ART - JavaScript
   Navigation, Form Validation, Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================
  // Mobile Navigation Toggle
  // =========================================
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const menuOverlay = document.getElementById('menuOverlay');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      if (menuOverlay) menuOverlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking overlay
    if (menuOverlay) {
      menuOverlay.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    // Close menu when clicking a nav link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        if (menuOverlay) menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // =========================================
  // Sticky Navbar on Scroll
  // =========================================
  const navbar = document.getElementById('navbar');
  
  if (navbar && !navbar.classList.contains('scrolled')) {
    // Only add scroll behavior for homepage (navbar starts transparent)
    const handleScroll = () => {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
  }

  // =========================================
  // Smooth Scroll for Anchor Links
  // =========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // =========================================
  // Fade-in Animation on Scroll
  // =========================================
  const fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  if (fadeElements.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.15
    };

    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger animation for siblings
          const delay = index * 100;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          fadeObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach(el => fadeObserver.observe(el));
  }

  // =========================================
  // Contact Form Validation
  // =========================================
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = document.getElementById('submitBtn');

    // Validation helpers
    const validators = {
      name: (value) => value.trim().length >= 2,
      email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      phone: (value) => /^[0-9]{10,15}$/.test(value.replace(/[\s\-\+\(\)]/g, '')),
      message: (value) => value.trim().length >= 5
    };

    const errorMessages = {
      name: 'Please enter your name (at least 2 characters)',
      email: 'Please enter a valid email address',
      phone: 'Please enter a valid phone number (10-15 digits)',
      message: 'Please enter your message (at least 5 characters)'
    };

    // Validate a single field
    function validateField(field) {
      const fieldName = field.name || field.id;
      const formGroup = field.closest('.form-group');
      const errorEl = formGroup.querySelector('.error-message');

      if (validators[fieldName] && !validators[fieldName](field.value)) {
        formGroup.classList.add('error');
        if (errorEl) errorEl.textContent = errorMessages[fieldName];
        return false;
      } else {
        formGroup.classList.remove('error');
        return true;
      }
    }

    // Live validation on blur
    contactForm.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        const formGroup = field.closest('.form-group');
        if (formGroup.classList.contains('error')) {
          validateField(field);
        }
      });
    });

    // Form submission
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fields = contactForm.querySelectorAll('input, textarea');
      let isValid = true;

      fields.forEach(field => {
        if (!validateField(field)) {
          isValid = false;
        }
      });

      if (isValid) {
        // Simulate form submission
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        setTimeout(() => {
          contactForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
          
          if (formSuccess) {
            formSuccess.classList.add('show');
            setTimeout(() => {
              formSuccess.classList.remove('show');
            }, 5000);
          }
        }, 1500);
      } else {
        // Scroll to first error
        const firstError = contactForm.querySelector('.form-group.error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }

  // =========================================
  // Animated Counter (Hero Stats)
  // =========================================
  const statNumbers = document.querySelectorAll('.stat-number');

  if (statNumbers.length > 0) {
    const animateCounter = (el) => {
      const text = el.textContent;
      const match = text.match(/(\d+)/);
      if (!match) return;

      const target = parseInt(match[1]);
      const suffix = text.replace(match[1], '');
      const duration = 2000;
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out quad
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(easeProgress * target);
        el.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
  }

  // =========================================
  // Gallery Lightbox Effect (simple)
  // =========================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;

      // Create lightbox overlay
      const lightbox = document.createElement('div');
      lightbox.style.cssText = `
        position: fixed; inset: 0; z-index: 10000;
        background: rgba(0,0,0,0.9); display: flex;
        align-items: center; justify-content: center;
        cursor: pointer; animation: fadeIn 0.3s ease;
        padding: 40px;
      `;

      const lightboxImg = document.createElement('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxImg.style.cssText = `
        max-width: 90%; max-height: 90vh;
        object-fit: contain; border-radius: 12px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.5);
        animation: scaleIn 0.3s ease;
      `;

      // Close button
      const closeBtn = document.createElement('span');
      closeBtn.innerHTML = '&times;';
      closeBtn.style.cssText = `
        position: absolute; top: 24px; right: 32px;
        font-size: 2.5rem; color: white; cursor: pointer;
        font-weight: 300; line-height: 1; z-index: 10001;
        transition: transform 0.2s;
      `;
      closeBtn.addEventListener('mouseenter', () => closeBtn.style.transform = 'scale(1.2)');
      closeBtn.addEventListener('mouseleave', () => closeBtn.style.transform = 'scale(1)');

      lightbox.appendChild(closeBtn);
      lightbox.appendChild(lightboxImg);
      document.body.appendChild(lightbox);
      document.body.style.overflow = 'hidden';

      const closeLightbox = () => {
        lightbox.style.opacity = '0';
        lightbox.style.transition = 'opacity 0.3s';
        setTimeout(() => {
          document.body.removeChild(lightbox);
          document.body.style.overflow = '';
        }, 300);
      };

      lightbox.addEventListener('click', closeLightbox);
      document.addEventListener('keydown', function handler(e) {
        if (e.key === 'Escape') {
          closeLightbox();
          document.removeEventListener('keydown', handler);
        }
      });
    });
  });

});
