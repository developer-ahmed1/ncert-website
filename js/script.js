// ============================================
// NCERT Pakistan — Interactive JavaScript
// ============================================

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const siteHeader = document.querySelector('.site-header');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteHeader.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    
    // Animate hamburger to X
    const spans = navToggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
      siteHeader.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });
}

// Live "last sync" clock in the status strip
function updateSyncTime() {
  const el = document.getElementById('syncTime');
  if (!el) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  el.textContent = `${hh}:${mm}:${ss} PKT`;
}
updateSyncTime();
setInterval(updateSyncTime, 1000);

// Animated counter for hero stats
function animateCounter(element, target, duration = 1500) {
  const isNumber = !isNaN(parseInt(target));
  if (!isNumber) return;
  
  const num = parseInt(target);
  const start = 0;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (num - start) * eased);
    
    element.textContent = target.includes('/') ? target : 
                          String(current).padStart(2, '0');
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  }
  
  requestAnimationFrame(update);
}

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      scrollObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all sections for reveal animations
document.querySelectorAll('.dept-overview-card, .service-card, .program-card, .phase-group, .timeline__item, .contact-info__card, .responsibility-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  scrollObserver.observe(el);
});

// Add staggered delays for grid items
document.querySelectorAll('.dept-overview-grid, .services-grid, .programs-grid, .phase-groups').forEach(grid => {
  grid.querySelectorAll('.dept-overview-card, .service-card, .program-card, .phase-group').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.08}s`;
  });
});

// Apply in-view state
const style = document.createElement('style');
style.textContent = `.in-view { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

// Header scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  
  if (currentScroll > 100) {
    siteHeader?.classList.add('scrolled');
  } else {
    siteHeader?.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
}, { passive: true });

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Contact form (front-end only)
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show success with animation
    if (formNote) {
      formNote.style.opacity = '0';
      formNote.textContent = '✓ Report received. A member of the SOC team will follow up within 24 hours.';
      formNote.style.transition = 'opacity 0.4s ease';
      setTimeout(() => { formNote.style.opacity = '1'; }, 100);
    }
    
    // Add success state to button
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      const originalText = submitBtn.textContent;
      submitBtn.textContent = '✓ Report Submitted';
      submitBtn.style.background = 'var(--accent-green)';
      submitBtn.style.color = '#060B14';
      
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        contactForm.reset();
      }, 3000);
    }
  });
}

// Particle effect for hero (subtle floating dots)
function createParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  
  const particleContainer = document.createElement('div');
  particleContainer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;';
  hero.prepend(particleContainer);
  
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
      position:absolute;
      width:${size}px;
      height:${size}px;
      border-radius:50%;
      background:rgba(0,229,155,${Math.random() * 0.15 + 0.05});
      left:${x}%;
      top:${y}%;
      animation: particleFloat ${duration}s ease-in-out ${delay}s infinite;
    `;
    particleContainer.appendChild(particle);
  }
  
  const particleStyle = document.createElement('style');
  particleStyle.textContent = `
    @keyframes particleFloat {
      0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
      25% { transform: translate(20px, -30px) scale(1.2); opacity: 0.6; }
      50% { transform: translate(-10px, -60px) scale(0.8); opacity: 0.4; }
      75% { transform: translate(15px, -20px) scale(1.1); opacity: 0.5; }
    }
  `;
  document.head.appendChild(particleStyle);
}

createParticles();

// Typing effect for hero (optional enhancement)
function typeWriter(element, text, speed = 50) {
  if (!element) return;
  let i = 0;
  element.textContent = '';
  
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}
