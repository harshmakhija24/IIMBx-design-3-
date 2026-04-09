/* ============================================================
   IIMBx Wireframe — script.js (Grand Enhancement Edition v3.0)
   Handles: Navbar, Scroll Reveal, Stats Counter, Carousel,
            Filter, Particles, Modals, Profile Popup,
            Rotating Hero Text, Course Transition Animations,
            Stitch MCP Persona Curation Panel
   ============================================================ */

(function () {
  'use strict';

  // Lock scroll immediately for intro loader
  document.body.style.overflow = 'hidden';

  // ── PAGE LOADER — PRESERVED EXACTLY ──────────────────────────
  window.addEventListener('load', () => {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      setTimeout(() => {
        loader.classList.add('loaded');
        document.body.style.overflow = '';
        // Show profile popup after loader finishes (unless already seen)
        setTimeout(() => showProfilePopupIfNew(), 600);
      }, 2500);
    }
  });

  // ── NAVBAR SCROLL EFFECT ─────────────────────────────────────
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // ── HAMBURGER MENU ───────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
    hamburger.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
    });
  });

  // ── SEARCH OVERLAY ───────────────────────────────────────────
  const searchBtn = document.getElementById('searchBtn');
  const searchClose = document.getElementById('searchClose');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchInput = document.getElementById('searchInput');

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      searchOverlay.classList.add('open');
      setTimeout(() => searchInput.focus(), 100);
    });
  }

  if (searchClose) {
    searchClose.addEventListener('click', () => {
      searchOverlay.classList.remove('open');
    });
  }

  // ── HERO PARTICLES ───────────────────────────────────────────
  const particlesContainer = document.getElementById('particles');

  function createParticles() {
    if (!particlesContainer) return;
    const count = 18;
    const colors = ['#C8A951', '#1F3A5F', '#D4B86A', '#2B4F7A'];

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        --dur: ${3 + Math.random() * 4}s;
        --delay: ${Math.random() * -6}s;
        width: ${2 + Math.random() * 3}px;
        height: ${2 + Math.random() * 3}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        opacity: ${0.15 + Math.random() * 0.3};
      `;
      particlesContainer.appendChild(p);
    }
  }

  createParticles();

  // ── SCROLL REVEAL ────────────────────────────────────────────
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── STATS COUNTER ────────────────────────────────────────────
  const statsSection = document.getElementById('stats');
  let statsCounted = false;

  function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();
    const isLarge = target >= 1000000;

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      if (isLarge) {
        el.textContent = (current >= 1000000)
          ? (current / 1000000).toFixed(1).replace('.0', '') + 'M'
          : Math.floor(current / 1000) + 'K';
      } else {
        el.textContent = current;
      }

      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = isLarge ? '1M' : target;
    }

    requestAnimationFrame(update);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !statsCounted) {
      statsCounted = true;
      const items = document.querySelectorAll('.stat-item');
      items.forEach((item, index) => {
        const count = parseInt(item.dataset.count);
        const counterEl = item.querySelector('.counter');
        setTimeout(() => {
          if (counterEl && count) animateCounter(counterEl, count);
        }, index * 400);
      });
    }
  }, { threshold: 0.5 });

  if (statsSection) statsObserver.observe(statsSection);

  // ── TESTIMONIALS CAROUSEL ────────────────────────────────────
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;

  function goToSlide(index) {
    if (!track) return;
    const cards = track.querySelectorAll('.testimonial-card');
    currentSlide = (index + cards.length) % cards.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index)));
  });

  if (track) setInterval(() => goToSlide(currentSlide + 1), 6000);

  // ── VIDEO MODAL ──────────────────────────────────────────────
  const videoModal = document.getElementById('videoModal');
  const watchVideoBtn = document.getElementById('watchVideoBtn');
  const modalClose = document.getElementById('modalClose');

  if (watchVideoBtn) watchVideoBtn.addEventListener('click', () => videoModal.classList.add('open'));
  if (modalClose) modalClose.addEventListener('click', () => videoModal.classList.remove('open'));

  // ══════════════════════════════════════════════════════════════
  // ── ROTATING HERO TEXT ────────────────────────────────────────
  // ══════════════════════════════════════════════════════════════
  function initRotatingText() {
    const items = document.querySelectorAll('.rotating-item');
    if (!items.length) return;

    let current = 0;
    const interval = 2800; // ms per phrase

    function rotateNext() {
      const prev = items[current];
      prev.classList.remove('active');
      prev.classList.add('exit');

      setTimeout(() => {
        prev.classList.remove('exit');
      }, 500);

      current = (current + 1) % items.length;
      items[current].classList.add('active');
    }

    setTimeout(() => {
      setInterval(rotateNext, interval);
    }, 2000);
  }

  // ══════════════════════════════════════════════════════════════
  // ── PERSONA CURATION DATA ─────────────────────────────────────
  // ══════════════════════════════════════════════════════════════

  const PERSONA_DATA = {
    student: {
      emoji: '🎓',
      label: 'Student / Learner',
      rotatingOverride: 'for everyone.',
      curationTitle: 'Your Future in Digital Business',
      note: 'We recommend starting with our multi-disciplinary undergraduate degree or foundational certificates designed for early careers.',
      recommendations: [
        { name: 'BBA in Digital Business & Entrepreneurship', icon: '🚀', desc: 'A 3-year online degree from IIMB.', meta: ['Online Degree', 'Degree'], link: 'https://iimbx.iimb.ac.in/bba-dbe/' },
        { name: 'AI for Managers Programme', icon: '🤖', desc: 'Bridge the gap between AI and business.', meta: ['Certificate', 'Most Popular'], link: '#' }
      ],
      alsoOffer: ['40+ SWAYAM Credit Courses', 'Digital Literacy Badges', 'Internship Certificates'],
      partnerships: [
        { name: 'National Education Policy (NEP) 2020', desc: 'Compliant flexible exit options.', link: '#' }
      ],
      highlightCardTitle: 'BBA in Digital Business'
    },
    professional: {
      emoji: '💼',
      label: 'Working Professional',
      rotatingOverride: 'for professionals.',
      curationTitle: 'Accelerate Your Career',
      note: 'Upskill with industry-aligned certificate programmes designed for high-impact roles without pausing your career.',
      recommendations: [
        { name: 'AI for Managers Programme', icon: '🤖', desc: 'Practical AI strategy for leaders.', meta: ['High Impact', '16 Months'], link: '#' },
        { name: 'FinTech Certificate Programme', icon: '📈', desc: 'Future-ready finance & technology.', meta: ['Certificate', '6 Months'], link: '#' }
      ],
      alsoOffer: ['Executive Short Courses', 'LinkedIn Integrated Badges', 'Global Alumni Network'],
      partnerships: [
        { name: 'Corporate Learning (B2B)', desc: 'Custom enterprise upskilling solutions.', link: '#' }
      ],
      highlightCardTitle: 'AI for Managers'
    },
    healthcare: {
      emoji: '🏥',
      label: 'Healthcare Professional',
      rotatingOverride: 'without walls.',
      curationTitle: 'Leadership in Medicine',
      note: 'Our PCHM programme brings world-class management expertise to doctors and hospital administrators.',
      recommendations: [
        { name: 'Professional Certificate in Hospital Management', icon: '🏥', desc: 'The gold standard for hospital leaders.', meta: ['12 Months', 'Top Rated'], link: '#' },
        { name: 'AI in Healthcare Operations', icon: '🔬', desc: 'Future-proof your medical practice.', meta: ['Coming Soon'], link: '#' }
      ],
      alsoOffer: ['Public Health MOOCs', 'Operation Excellence Toolkits', 'Admin Case Studies'],
      partnerships: [
        { name: 'Public Health Department Collaborations', desc: 'Empowering government medical officers.', link: '#' }
      ],
      highlightCardTitle: 'Hospital Management'
    },
    educator: {
      emoji: '📚',
      label: 'Educator / Professor',
      rotatingOverride: 'for Institutions.',
      curationTitle: 'Elevate Your Teaching',
      note: 'Learn to design and deliver high-quality digital learning experiences with our Faculty Development Programme.',
      recommendations: [
        { name: 'Faculty Development Programme (FDP)', icon: '📐', desc: 'Pedagogical excellence for digital age.', meta: ['Certification'], link: '#' },
        { name: 'Sangam Digital Learning Community', icon: '🤝', desc: 'Peer-to-peer network for professors.', meta: ['Community Free'], link: 'https://sangamdlc.org' }
      ],
      alsoOffer: ['Course Design Workshops', 'LMS Integration Guides', 'Case Writing Pedagogy'],
      partnerships: [
        { name: 'Academic Partnership Programme', desc: 'Lend IIMB courses to your college.', link: '#' }
      ],
      highlightCardTitle: 'Faculty Development'
    },
    pilot: {
      emoji: '✈️',
      label: 'Aviation Professional',
      rotatingOverride: 'at internet scale.',
      curationTitle: 'Master the Skies & Business',
      note: 'Built for aviation leaders to bridge the gap between operational excellence and management strategy.',
      recommendations: [
        { name: 'Airlines Management Programme', icon: '✈️', desc: 'Strategic management for airlines.', meta: ['Industry Focused'], link: '#' },
        { name: 'Supply Chain Management', icon: '📦', desc: 'Mastering logistics and delivery.', meta: ['Certificate'], link: '#' }
      ],
      alsoOffer: ['Operational Excellence Toolkits', 'Aviation Case Studies'],
      partnerships: [
        { name: 'Industry Collaborations', desc: 'Direct MoUs with airline carriers.', link: '#' }
      ],
      highlightCardTitle: 'Airlines Management'
    },
    institution: {
      emoji: '🏛️',
      label: 'Institution',
      rotatingOverride: 'for Institutions.',
      curationTitle: 'Institutional Excellence',
      note: 'IIMBx partners with universities and corporations to deliver custom learning solutions and community platforms.',
      recommendations: [
        { name: 'Sangam DLC (Digital Learning Community)', icon: '🤝', desc: 'Collaborative hub for educators.', meta: ['Community', 'Free'], link: 'https://sangamdlc.org' },
        { name: 'Academic Partnership Programme', icon: '🏛️', desc: 'Onboard IIMB courses to your LMS.', meta: ['MoU Required'], link: '#' }
      ],
      alsoOffer: ['Custom LMS Hosting', 'Blended Learning Solutions', 'Corporate Training Badges'],
      partnerships: [
        { name: 'Digital Learning Day 2025', desc: 'Annual event for academic partners.', link: '#' },
        { name: 'Sangam Project Partnerships', desc: 'Joint research in digital pedagogy.', link: '#' }
      ],
      highlightCardTitle: 'Faculty Development'
    },
    government: {
      emoji: '⚖️',
      label: 'Government / Public Servant',
      rotatingOverride: 'at internet scale.',
      curationTitle: 'Public Service Leadership',
      note: 'IIMBx powers major government digital learning initiatives across India, training thousands of civil servants.',
      recommendations: [
        { name: 'iGOT Karmayogi Courses', icon: '🇮🇳', desc: 'MOOCs for Indias civil services.', meta: ['Karmayogi Portal'], link: 'https://igotkarmayogi.gov.in/' },
        { name: 'Leadership for Public Healthcare', icon: '🏥', desc: 'PCHM for government doctors.', meta: ['Gov Spec'], link: '#' }
      ],
      alsoOffer: ['Effective Business Communication', 'Statistical Literacy for Policy', 'Public Finance Badges'],
      partnerships: [
        { name: 'Mission Karmayogi', desc: 'National Capacity Building Partnership.', link: '#' },
        { name: 'DoPT Collaborations', desc: 'Direct state and central government MoUs.', link: '#' }
      ],
      highlightCardTitle: 'Hospital Management'
    },
    other: {
      emoji: '🔭',
      label: 'Explorer',
      rotatingOverride: 'Anywhere in the world.',
      curationTitle: 'Explore the World of IIMBx',
      note: 'Welcome! Discover a curated selection of world-class management programmes from IIM Bangalore.',
      recommendations: [
        { name: 'Explore Full Programme Catalog', icon: '📖', desc: 'Review all available paths.', meta: ['40+ Courses'], link: '#programmes' },
        { name: 'View MOOCs on edX', icon: '🌐', desc: 'International certificate paths.', meta: ['External'], link: 'https://www.edx.org/school/iimbx' }
      ],
      alsoOffer: ['IIMBx Blog', 'Newsletter Updates', 'Alumni Stories'],
      partnerships: [
        { name: 'SWAYAM Initiative', desc: 'MOOCs for all Indian learners.', link: 'https://swayam.gov.in/nc_details/IIMB' }
      ],
      highlightCardTitle: 'AI for Managers'
    }
  };

  // ══════════════════════════════════════════════════════════════
  // ── CURATION PANEL POPULATION ─────────────────────────────────
  // ══════════════════════════════════════════════════════════════

  function populateCurationPanel(personaKey) {
    const data = PERSONA_DATA[personaKey];
    if (!data) return;

    const panel = document.getElementById('curationPanel');
    if (!panel) return;

    let html = `
      <div class="cp-header">
        <div class="cp-header-top">
          <img src="https://iimbx.iimb.ac.in/wp-content/uploads/2026/04/IIMbx-new-logoo-scaled_11zon-2_11zon_11zon.webp" alt="IIMBx Logo" class="cp-iimbx-asset">
          <button class="cp-close" id="cpClose">✕</button>
        </div>
        <div class="cp-persona-badge">
          <span>${data.emoji}</span>
          <span>${data.label}</span>
        </div>
        <h2 class="cp-heading">${data.curationTitle}</h2>
        <p class="cp-sub">Tailored recommendations based on your profile.</p>
      </div>

      <div class="cp-body">
        <!-- Message -->
        <div class="cp-message-card">
          ${data.note}
        </div>

        <!-- Recommendations -->
        <div class="cp-section">
          <p class="cp-section-label">Top Recommendations</p>
          <div class="cp-prog-list">
            ${data.recommendations.map((p, i) => `
              <a href="${p.link}" class="cp-prog-card ${i === 0 ? 'top-pick' : 'secondary'}">
                <div class="cp-prog-icon">${p.icon}</div>
                <div class="cp-prog-text">
                  <div class="cp-prog-name">${p.name}</div>
                  <p class="cp-prog-desc">${p.desc}</p>
                  <div class="cp-prog-meta">
                    ${p.meta.map(m => `<span class="cp-meta-chip">${m}</span>`).join('')}
                  </div>
                </div>
                <div class="cp-prog-arrow">→</div>
              </a>
            `).join('')}
          </div>
        </div>

        <!-- Also Offer -->
        <div class="cp-section">
          <p class="cp-section-label">Also For You</p>
          <div class="cp-also-available">
            ${data.alsoOffer.map(o => `<span class="cp-chip">${o}</span>`).join('')}
          </div>
        </div>

        <!-- Partnerships -->
        <div class="cp-section">
          <p class="cp-section-label">Key Projects & Partnerships</p>
          <div class="cp-partnership-list">
            ${data.partnerships.map(pr => `
              <div class="cp-partnership-item">
                <div class="cp-partnership-icon">✨</div>
                <div class="cp-partnership-text">
                  <strong>${pr.name}</strong>
                  <span>${pr.desc}</span>
                  ${pr.link !== '#' ? `<a href="${pr.link}" target="_blank" class="cp-partnership-link">Learn More →</a>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="cp-footer">
        <a href="#programmes" class="cp-btn-primary" id="cpStartLearning">
          <span>Start Learning Today</span>
          <span>→</span>
        </a>
        <button class="cp-btn-catalog" id="cpBrowseCatalog">Browse Full Catalog</button>
      </div>
    `;

    panel.innerHTML = html;

    // Attach local events
    document.getElementById('cpClose').addEventListener('click', closeCurationPanel);
    document.getElementById('cpBrowseCatalog').addEventListener('click', () => {
      closeCurationPanel();
      document.getElementById('programmes').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('cpStartLearning').addEventListener('click', (e) => {
      e.preventDefault();
      closeCurationPanel();
      triggerSpotlight(data.highlightCardTitle);
    });
  }

  function openCurationPanel() {
    document.getElementById('curationPanel').classList.add('open');
    document.getElementById('curationOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCurationPanel() {
    document.getElementById('curationPanel').classList.remove('open');
    document.getElementById('curationOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  // ══════════════════════════════════════════════════════════════
  // ── SPOTLIGHT ANIMATION LOGIC ─────────────────────────────────
  // ══════════════════════════════════════════════════════════════

  function triggerSpotlight(titleFragment) {
    const cards = document.querySelectorAll('.prog-card');
    let targetCard = null;

    cards.forEach(card => {
      const title = card.querySelector('.prog-title');
      if (title && title.textContent.includes(titleFragment)) {
        targetCard = card;
      }
    });

    if (targetCard) {
      // Clear previous spotlights
      document.querySelectorAll('.prog-card').forEach(c => {
        c.classList.remove('persona-spotlight');
        const oldBadge = c.querySelector('.persona-attention-badge');
        if (oldBadge) oldBadge.remove();
      });

      // Scroll to it
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Apply spotlight after scroll
      setTimeout(() => {
        targetCard.classList.add('persona-spotlight');

        // Add attention badge
        const badge = document.createElement('div');
        badge.className = 'persona-attention-badge';
        badge.textContent = '✨ YOUR TOP PICK';
        targetCard.appendChild(badge);
      }, 400);
    }
  }

  // ══════════════════════════════════════════════════════════════
  // ── POPUP & PERSONA FLOW ──────────────────────────────────────
  // ══════════════════════════════════════════════════════════════

  let selectedPersona = null;

  function showProfilePopupIfNew() {
    const seen = localStorage.getItem('iimbx_profile_seen');
    if (seen) return;
    const popup = document.getElementById('profilePopup');
    if (popup) popup.classList.remove('hidden');
  }

  function hidePopup() {
    const popup = document.getElementById('profilePopup');
    if (popup) popup.classList.add('hidden');
    localStorage.setItem('iimbx_profile_seen', 'true');
  }

  // Persona card click in popup
  const personaGrid = document.getElementById('personaGrid');
  if (personaGrid) {
    personaGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.persona-card');
      if (!card) return;

      document.querySelectorAll('.persona-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');

      selectedPersona = card.dataset.persona;
      const label = card.dataset.label;
      const emoji = card.querySelector('.persona-emoji')?.textContent || '🎉';

      // Update step 2
      const emojiEl = document.getElementById('popupPersonaEmoji');
      const nameEl = document.getElementById('popupPersonaName');
      if (emojiEl) emojiEl.textContent = emoji;
      if (nameEl) nameEl.textContent = label;

      // Transition to step 2
      setTimeout(() => {
        document.getElementById('popupStep1').classList.add('hidden');
        document.getElementById('popupStep2').classList.remove('hidden');
      }, 300);
    });
  }

  // "Show Curated Offers" button
  const popupPersonalise = document.getElementById('popupPersonalise');
  if (popupPersonalise) {
    popupPersonalise.addEventListener('click', () => {
      if (selectedPersona) {
        populateCurationPanel(selectedPersona);
        hidePopup();

        // Lock background rotating text to persona relevant phrase
        const data = PERSONA_DATA[selectedPersona];
        const rot0 = document.querySelector('.rotating-item[data-index="0"]');
        if (rot0 && data) rot0.textContent = data.rotatingOverride;

        // Open curated side panel
        setTimeout(openCurationPanel, 400);
      } else {
        hidePopup();
      }
    });
  }

  const popupMainSite = document.getElementById('popupMainSite');
  if (popupMainSite) {
    popupMainSite.addEventListener('click', () => {
      hidePopup();
    });
  }

  const popupSkip = document.getElementById('popupSkip');
  if (popupSkip) {
    popupSkip.addEventListener('click', hidePopup);
  }

  // Overlay click to close
  const curationOverlay = document.getElementById('curationOverlay');
  if (curationOverlay) {
    curationOverlay.addEventListener('click', closeCurationPanel);
  }

  // ── INIT ──
  initRotatingText();

  // ══════════════════════════════════════════════════════════════
  // ── REDIRECT & NAVIGATION ANIMATIONS ──────────────────────────
  // ══════════════════════════════════════════════════════════════

  // 1. Course Redirection (Overlay Animation)
  // Triggers for program cards and hero floating cards
  const courseLinks = document.querySelectorAll('.prog-card-link, .floating-card');
  courseLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const url = this.getAttribute('href');
      if (!url || url.startsWith('#')) return;

      e.preventDefault();
      const course = this.dataset.course || 'default';
      const overlay = document.getElementById('courseTransitionOverlay');
      
      if (overlay) {
        // Set course-specific state for icon/animation
        overlay.setAttribute('data-course', course);
        overlay.classList.add('active');
        
        setTimeout(() => {
          window.open(url, '_blank');
          // Hide overlay after a snappier delay
          setTimeout(() => overlay.classList.remove('active'), 500);
        }, 800); // Reduced from 1400ms for faster feel
      } else {
        window.open(url, '_blank');
      }
    });
  });

  // 2. Internal Navigation (Swift Wipe Animation)
  // Triggers for all anchor links pointing to IDs on the same page
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const swift = document.getElementById('swiftTransition');
      
      if (swift) {
        swift.classList.add('active');
        
        // Wait for wipe to cover the screen (halfway through animation)
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'auto' }); // 'auto' because wipe handles the 'smoothness' feel
          
          // Sync with navbar active states if needed
          document.querySelectorAll('.nav-link').forEach(nl => nl.classList.remove('active'));
          if (this.classList.contains('nav-link')) this.classList.add('active');
        }, 500);

        // Remove class after animation finishes
        setTimeout(() => {
          swift.classList.remove('active');
        }, 1000);
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
