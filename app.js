/* ============================================================
   UMESH PAWAK — PORTFOLIO JS
   Cursor · Nav · Counter · Reveal · Typing · Formspree Form
   ============================================================ */

// ---- CURSOR ----
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

if (window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animFollower);
  }
  animFollower();

  document.querySelectorAll('a, button, .service-card, .project-img').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
      follower.style.transform = 'translate(-50%,-50%) scale(0.5)';
      follower.style.opacity = '0.4';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.opacity = '1';
    });
  });
}

// ---- NAV SCROLL ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ---- HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('nav-mobile');
hamburger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});
navMobile.querySelectorAll('.nav-mobile-link').forEach(link => {
  link.addEventListener('click', () => navMobile.classList.remove('open'));
});

// ---- SMOOTH ANCHOR CLOSE NAV ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- TYPING ANIMATION ----
const roles = [
  'Full-Stack AI Engineer',
  'LLM Pipeline Architect',
  'Healthcare AI Builder',
  'Prompt Engineer',
  'React & Next.js Dev',
  'ML Practitioner'
];
let roleIdx = 0, charIdx = 0, isDeleting = false;
const titleEl = document.getElementById('title-rotate');

function typeRole() {
  const current = roles[roleIdx];
  if (!isDeleting) {
    titleEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(typeRole, 2000);
      return;
    }
  } else {
    titleEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeRole, isDeleting ? 50 : 90);
}
typeRole();

// ---- COUNTER ANIMATION ----
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const update = () => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current < target) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('revealed');
        // also trigger counters if in hero
        entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      }, parseInt(delay));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// ---- COUNTER SEPARATE OBSERVER (hero) ----
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

// ---- ML BAR ANIMATION ----
const mlObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.ml-bar').forEach((bar, i) => {
        bar.style.animationDelay = `${i * 0.15}s`;
        bar.style.animationPlayState = 'running';
      });
      mlObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const mlCard = document.querySelector('.ml-visual-card');
if (mlCard) {
  mlCard.querySelectorAll('.ml-bar').forEach(bar => {
    bar.style.animationPlayState = 'paused';
  });
  mlObserver.observe(mlCard);
}

// ---- PARALLAX ORBS ----
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  document.querySelectorAll('.hero-orb-1').forEach(o => {
    o.style.transform = `translate(${sy * 0.05}px, ${sy * 0.04}px)`;
  });
  document.querySelectorAll('.hero-orb-2').forEach(o => {
    o.style.transform = `translate(${-sy * 0.04}px, ${-sy * 0.03}px)`;
  });
}, { passive: true });

// ---- CARD TILT ----
document.querySelectorAll('.service-card, .project-block').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const maxTilt = 4;
    card.style.transform = `
      translateY(-6px)
      perspective(1000px)
      rotateY(${(x / rect.width) * maxTilt}deg)
      rotateX(${-(y / rect.height) * maxTilt}deg)
    `;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---- FORMSPREE FORM SUBMIT ----
async function handleFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const btn = document.getElementById('form-submit-btn');
  const success = document.getElementById('form-success');
  const error = document.getElementById('form-error');
  
  btn.disabled = true;
  btn.innerHTML = '<span>Sending...</span>';
  success.classList.remove('visible');
  error.classList.remove('visible');

  // We are using Formspree via AJAX
  const data = new FormData(form);
  
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    });
    
    if (response.ok) {
      btn.innerHTML = '<span>Sent!</span>';
      success.classList.add('visible');
      form.reset();
      
      // Reset button after 4 seconds
      setTimeout(() => {
        btn.innerHTML = '<span>Send Message</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
        btn.disabled = false;
      }, 4000);
      
    } else {
      throw new Error('Form response not ok');
    }
  } catch (err) {
    btn.innerHTML = '<span>Error</span>';
    error.classList.add('visible');
    
    // Reset button
    setTimeout(() => {
      btn.innerHTML = '<span>Send Message</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      btn.disabled = false;
    }, 4000);
  }
}

// ---- ACTIVE NAV HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });

sections.forEach(s => activeObserver.observe(s));

// ---- PROJECT IMG HOVER PARALLAX ----
document.querySelectorAll('.project-img-main').forEach(img => {
  img.addEventListener('mousemove', e => {
    const rect = img.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    img.style.transform = `scale(1.04) perspective(600px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  img.addEventListener('mouseleave', () => {
    img.style.transform = '';
  });
});

console.log('%c⚡ Umesh Pawak — Full-Stack AI Engineer', 'font-size:18px; font-weight:bold; color:#4f46e5; font-family:monospace;');
console.log('%cUmesh Pawak | umeshpawaiya8839@gmail.com | github.com/umeshpawak', 'color:#0ea5e9; font-family:monospace;');
