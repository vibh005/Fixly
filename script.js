/* =========================================================
   Fixly — script.js
   Vanilla JS: data, rendering, interactivity, form handling
   ========================================================= */

(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. DATA
  --------------------------------------------------------- */
  const CATEGORIES = [
    { id:'plumbing',   name:'Plumbing',        icon:'🔧', desc:'Leaks, taps, pipes' },
    { id:'electrical',  name:'Electrical',      icon:'💡', desc:'Wiring, switches, fans' },
    { id:'carpentry',   name:'Carpentry',       icon:'🪚', desc:'Furniture, doors, repairs' },
    { id:'cleaning',    name:'Home Cleaning',   icon:'🧹', desc:'Deep & regular cleaning' },
    { id:'painting',    name:'Painting',        icon:'🎨', desc:'Interior & exterior' },
    { id:'appliance',   name:'Appliance Repair',icon:'🧰', desc:'AC, fridge, washing machine' },
    { id:'pest',        name:'Pest Control',    icon:'🐜', desc:'Cockroach, termite, rodent' },
    { id:'salon',       name:'Salon at Home',   icon:'💇', desc:'Haircut, spa, grooming' },
  ];

  const SERVICES = [
    { id:1,  cat:'plumbing',  icon:'🚰', name:'Tap & Faucet Repair',         desc:'Fix leaking or broken taps and faucets in kitchen or bathroom.', price:249, rating:4.8, reviews:2140, popular:true },
    { id:2,  cat:'plumbing',  icon:'🚿', name:'Bathroom Fitting Installation', desc:'Installation of showers, wash basins and bathroom fittings.', price:499, rating:4.7, reviews:980 },
    { id:3,  cat:'plumbing',  icon:'🔧', name:'Pipe Leakage Fix',            desc:'Diagnose and repair leaking pipelines under sink or wall.', price:399, rating:4.6, reviews:1310 },
    { id:4,  cat:'electrical',icon:'💡', name:'Switch & Socket Repair',      desc:'Replace faulty switches, sockets and MCBs safely.', price:199, rating:4.8, reviews:1870, popular:true },
    { id:5,  cat:'electrical',icon:'🌀', name:'Ceiling Fan Installation',    desc:'Installation or uninstallation of ceiling and exhaust fans.', price:299, rating:4.7, reviews:1420 },
    { id:6,  cat:'electrical',icon:'🔌', name:'Full House Wiring Check',     desc:'Complete electrical safety inspection and wiring audit.', price:699, rating:4.6, reviews:610 },
    { id:7,  cat:'carpentry', icon:'🚪', name:'Door & Window Repair',        desc:'Fix squeaky hinges, jammed doors and broken window frames.', price:349, rating:4.7, reviews:960 },
    { id:8,  cat:'carpentry', icon:'🪑', name:'Furniture Assembly',          desc:'Assemble flat-pack furniture, wardrobes and beds.', price:449, rating:4.8, reviews:1105, popular:true },
    { id:9,  cat:'carpentry', icon:'🛠️', name:'Custom Shelving',             desc:'Design and install custom wall shelves and cabinets.', price:899, rating:4.6, reviews:430 },
    { id:10, cat:'cleaning',  icon:'🧽', name:'Deep Home Cleaning',          desc:'Full-home deep cleaning including kitchen and bathrooms.', price:1499, rating:4.9, reviews:3200, popular:true },
    { id:11, cat:'cleaning',  icon:'🛋️', name:'Sofa & Carpet Cleaning',      desc:'Steam cleaning for sofas, carpets and upholstery.', price:799, rating:4.7, reviews:1540 },
    { id:12, cat:'cleaning',  icon:'🪟', name:'Bathroom Deep Cleaning',      desc:'Descaling, tile cleaning and sanitisation.', price:399, rating:4.8, reviews:2010 },
    { id:13, cat:'painting',  icon:'🎨', name:'Interior Wall Painting',      desc:'Fresh coat of paint for one or more rooms.', price:2499, rating:4.7, reviews:740 },
    { id:14, cat:'painting',  icon:'🖌️', name:'Texture & Accent Wall',       desc:'Decorative texture painting for a feature wall.', price:1899, rating:4.6, reviews:390 },
    { id:15, cat:'appliance', icon:'❄️', name:'AC Service & Repair',         desc:'General service, gas refill and cooling issue fixes.', price:549, rating:4.8, reviews:2870, popular:true },
    { id:16, cat:'appliance', icon:'🧺', name:'Washing Machine Repair',      desc:'Diagnose and fix washing machine faults.', price:399, rating:4.6, reviews:1220 },
    { id:17, cat:'appliance', icon:'🧊', name:'Refrigerator Repair',         desc:'Cooling issues, gas leak and compressor repair.', price:449, rating:4.7, reviews:980 },
    { id:18, cat:'pest',      icon:'🐜', name:'General Pest Control',        desc:'Cockroach, ant and general insect treatment.', price:599, rating:4.7, reviews:1650 },
    { id:19, cat:'pest',      icon:'🐀', name:'Termite Treatment',           desc:'Anti-termite treatment with warranty.', price:1299, rating:4.6, reviews:520 },
    { id:20, cat:'salon',     icon:'💇', name:"Women's Salon at Home",       desc:'Haircut, facial, waxing and grooming at home.', price:699, rating:4.8, reviews:1890 },
    { id:21, cat:'salon',     icon:'💈', name:"Men's Grooming at Home",      desc:'Haircut, shave and grooming services for men.', price:399, rating:4.7, reviews:1340 },
  ];

  /* ---------------------------------------------------------
     2. UTILITIES
  --------------------------------------------------------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const money = n => '₹' + n.toLocaleString('en-IN');

  function showToast(msg, type = '') {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.className = 'toast show' + (type ? ' ' + type : '');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  function getBookings() {
    try { return JSON.parse(localStorage.getItem('fixly_bookings')) || []; }
    catch { return []; }
  }
  function saveBooking(booking) {
    const bookings = getBookings();
    bookings.push(booking);
    localStorage.setItem('fixly_bookings', JSON.stringify(bookings));
  }

  /* ---------------------------------------------------------
     3. NAVBAR (mobile menu + scroll shadow)
  --------------------------------------------------------- */
  function initNavbar() {
    const navbar = $('#navbar');
    const hamburger = $('#hamburger');
    if (hamburger && navbar) {
      hamburger.addEventListener('click', () => {
        navbar.classList.toggle('menu-open');
        const icon = hamburger.querySelector('i');
        icon.className = navbar.classList.contains('menu-open') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      });
      $$('.nav-links a', navbar).forEach(a => a.addEventListener('click', () => {
        navbar.classList.remove('menu-open');
        hamburger.querySelector('i').className = 'fa-solid fa-bars';
      }));
    }
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------
     4. SCROLL REVEAL ANIMATION
  --------------------------------------------------------- */
  function initScrollReveal() {
    const items = $$('[data-animate]');
    if (!items.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(el => observer.observe(el));
  }

  /* ---------------------------------------------------------
     5. CATEGORY GRID (home page)
  --------------------------------------------------------- */
  function renderCategories() {
    const grid = $('#categoryGrid');
    if (!grid) return;
    grid.innerHTML = CATEGORIES.map(c => `
      <a class="category-card" href="services.html?cat=${c.id}">
        <span class="cat-icon">${c.icon}</span>
        <h3>${c.name}</h3>
        <span>${c.desc}</span>
      </a>
    `).join('');
  }

  /* ---------------------------------------------------------
     6. SERVICE CARD TEMPLATE
  --------------------------------------------------------- */
  function serviceCard(s) {
    const catName = CATEGORIES.find(c => c.id === s.cat)?.name || s.cat;
    return `
      <div class="service-card" data-id="${s.id}">
        <div class="service-thumb">${s.icon}</div>
        <div class="service-body">
          <span class="service-cat-tag">${catName}</span>
          <h3>${s.name}</h3>
          <p>${s.desc}</p>
          <div class="service-meta">
            <span class="service-rating"><i class="fa-solid fa-star"></i> ${s.rating} (${s.reviews})</span>
            <span class="service-price">${money(s.price)} <small>onwards</small></span>
          </div>
          <button class="btn btn-primary full-width book-btn" data-id="${s.id}">Book Now</button>
        </div>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     7. POPULAR SERVICES (home page)
  --------------------------------------------------------- */
  function renderPopular() {
    const grid = $('#popularGrid');
    if (!grid) return;
    const popular = SERVICES.filter(s => s.popular).slice(0, 6);
    grid.innerHTML = popular.map(serviceCard).join('');
  }

  /* ---------------------------------------------------------
     8. ALL SERVICES PAGE — filters + search
  --------------------------------------------------------- */
  function initServicesPage() {
    const grid = $('#allServicesGrid');
    if (!grid) return;

    const filterBar = $('#filterBar');
    const resultsCount = $('#resultsCount');
    const emptyState = $('#emptyState');
    const searchInput = $('#servicesSearchInput');
    const searchForm = $('#servicesSearchForm');

    // Build filter chips
    filterBar.innerHTML = `<button class="filter-chip active" data-cat="all">All Services</button>` +
      CATEGORIES.map(c => `<button class="filter-chip" data-cat="${c.id}">${c.icon} ${c.name}</button>`).join('');

    const params = new URLSearchParams(location.search);
    let activeCat = params.get('cat') || 'all';
    let query = '';

    function render() {
      let list = SERVICES.filter(s => activeCat === 'all' || s.cat === activeCat);
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        list = list.filter(s => s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q));
      }
      grid.innerHTML = list.map(serviceCard).join('');
      resultsCount.textContent = `${list.length} service${list.length !== 1 ? 's' : ''} found`;
      emptyState.hidden = list.length !== 0;
    }

    // Set active chip based on URL
    $$('.filter-chip', filterBar).forEach(chip => {
      chip.classList.toggle('active', chip.dataset.cat === activeCat);
      chip.addEventListener('click', () => {
        activeCat = chip.dataset.cat;
        $$('.filter-chip', filterBar).forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const url = new URL(location);
        if (activeCat === 'all') url.searchParams.delete('cat'); else url.searchParams.set('cat', activeCat);
        history.replaceState(null, '', url);
        render();
      });
    });

    if (searchForm) {
      searchForm.addEventListener('submit', e => {
        e.preventDefault();
        query = searchInput.value;
        render();
      });
      searchInput.addEventListener('input', () => { query = searchInput.value; render(); });
    }

    render();
  }

  /* ---------------------------------------------------------
     9. HOME PAGE HERO SEARCH -> redirect to services.html
  --------------------------------------------------------- */
  function initHeroSearch() {
    const form = $('#searchForm');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const q = $('#searchInput').value.trim();
      location.href = 'services.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  }
  // If services.html loaded with ?q=, pipe it into the search box
  function applyIncomingQuery() {
    const input = $('#servicesSearchInput');
    if (!input) return;
    const q = new URLSearchParams(location.search).get('q');
    if (q) { input.value = q; input.dispatchEvent(new Event('input')); }
  }

  /* ---------------------------------------------------------
     10. BOOKING MODAL
  --------------------------------------------------------- */
  function initBookingModal() {
    const overlay = $('#bookingModal');
    if (!overlay) return;
    const modalContent = $('#modalContent');
    const closeBtn = $('#modalClose');

    function open() { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { overlay.classList.remove('open'); document.body.style.overflow = ''; }

    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

    document.addEventListener('click', e => {
      const btn = e.target.closest('.book-btn');
      if (!btn) return;
      const service = SERVICES.find(s => s.id === Number(btn.dataset.id));
      if (!service) return;
      renderBookingForm(service);
      open();
    });

    function renderBookingForm(service) {
      const today = new Date().toISOString().split('T')[0];
      modalContent.innerHTML = `
        <div class="modal-service-head">
          <div class="thumb">${service.icon}</div>
          <div>
            <h3>${service.name}</h3>
            <span>${money(service.price)} onwards</span>
          </div>
        </div>
        <form id="bookingForm" novalidate>
          <div class="form-group">
            <label for="bkName">Full name</label>
            <input type="text" id="bkName" required>
            <span class="error-msg">Please enter your name</span>
          </div>
          <div class="form-group">
            <label for="bkPhone">Phone number</label>
            <input type="tel" id="bkPhone" placeholder="10-digit mobile number" required>
            <span class="error-msg">Enter a valid 10-digit phone number</span>
          </div>
          <div class="form-group">
            <label for="bkAddress">Address</label>
            <input type="text" id="bkAddress" placeholder="House no, street, area" required>
            <span class="error-msg">Please enter your address</span>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="bkDate">Preferred date</label>
              <input type="date" id="bkDate" min="${today}" required>
              <span class="error-msg">Please choose a date</span>
            </div>
            <div class="form-group">
              <label for="bkTime">Preferred slot</label>
              <select id="bkTime" required>
                <option value="">Select slot</option>
                <option>9:00 AM - 11:00 AM</option>
                <option>11:00 AM - 1:00 PM</option>
                <option>2:00 PM - 4:00 PM</option>
                <option>4:00 PM - 6:00 PM</option>
                <option>6:00 PM - 8:00 PM</option>
              </select>
              <span class="error-msg">Please choose a slot</span>
            </div>
          </div>
          <button type="submit" class="btn btn-primary full-width">Confirm Booking <i class="fa-solid fa-arrow-right"></i></button>
        </form>
      `;

      const form = $('#bookingForm', modalContent);
      form.addEventListener('submit', e => {
        e.preventDefault();
        const fields = [
          { el: $('#bkName', form), test: v => v.trim().length >= 2 },
          { el: $('#bkPhone', form), test: v => /^[6-9]\d{9}$/.test(v.trim()) },
          { el: $('#bkAddress', form), test: v => v.trim().length >= 5 },
          { el: $('#bkDate', form), test: v => v !== '' },
          { el: $('#bkTime', form), test: v => v !== '' },
        ];
        let valid = true;
        fields.forEach(f => {
          const group = f.el.closest('.form-group');
          if (!f.test(f.el.value)) { group.classList.add('error'); valid = false; }
          else group.classList.remove('error');
        });
        if (!valid) return;

        const booking = {
          service: service.name,
          price: service.price,
          name: $('#bkName', form).value.trim(),
          phone: $('#bkPhone', form).value.trim(),
          address: $('#bkAddress', form).value.trim(),
          date: $('#bkDate', form).value,
          time: $('#bkTime', form).value,
          bookedAt: new Date().toISOString(),
        };
        saveBooking(booking);
        renderConfirmation(service, booking);
      });
    }

    function renderConfirmation(service, booking) {
      const dateStr = new Date(booking.date).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' });
      modalContent.innerHTML = `
        <div class="booking-success">
          <i class="fa-solid fa-circle-check"></i>
          <h3>Booking confirmed!</h3>
          <p>A verified professional will be assigned shortly. You'll receive a confirmation call on your registered number.</p>
          <div class="booking-summary">
            <div><span>Service</span><strong>${service.name}</strong></div>
            <div><span>Date</span><strong>${dateStr}</strong></div>
            <div><span>Time slot</span><strong>${booking.time}</strong></div>
            <div><span>Estimated price</span><strong>${money(booking.price)}</strong></div>
            <div><span>Address</span><strong>${booking.address}</strong></div>
          </div>
          <button class="btn btn-primary full-width" id="closeConfirm">Done</button>
        </div>
      `;
      $('#closeConfirm', modalContent).addEventListener('click', close);
      showToast('Booking confirmed successfully!', 'success');
    }
  }

  /* ---------------------------------------------------------
     11. CONTACT FORM VALIDATION
  --------------------------------------------------------- */
  function initContactForm() {
    const form = $('#contactForm');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const rules = [
        { el: $('#cName', form), test: v => v.trim().length >= 2 },
        { el: $('#cPhone', form), test: v => /^[6-9]\d{9}$/.test(v.trim()) },
        { el: $('#cEmail', form), test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        { el: $('#cSubject', form), test: v => v !== '' },
        { el: $('#cMessage', form), test: v => v.trim().length >= 10 },
      ];
      let valid = true;
      rules.forEach(r => {
        const group = r.el.closest('.form-group');
        if (!r.test(r.el.value)) { group.classList.add('error'); valid = false; }
        else group.classList.remove('error');
      });
      if (!valid) { showToast('Please fix the highlighted fields', 'error'); return; }
      showToast('Message sent! We will get back to you soon.', 'success');
      form.reset();
    });
  }

  /* ---------------------------------------------------------
     12. FAQ ACCORDION
  --------------------------------------------------------- */
  function initAccordion() {
    const acc = $('#faqAccordion');
    if (!acc) return;
    $$('.accordion-item', acc).forEach(item => {
      $('.accordion-header', item).addEventListener('click', () => {
        const wasOpen = item.classList.contains('open');
        $$('.accordion-item', acc).forEach(i => i.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });
  }

  /* ---------------------------------------------------------
     13. AUTH PAGE (login/signup tabs + validation)
  --------------------------------------------------------- */
  function initAuthPage() {
    const tabs = $$('.auth-tab');
    if (!tabs.length) return;
    const loginForm = $('#loginForm');
    const signupForm = $('#signupForm');

    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const isLogin = tab.dataset.tab === 'login';
      loginForm.hidden = !isLogin;
      signupForm.hidden = isLogin;
    }));

    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const rules = [
        { el: $('#loginEmail'), test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        { el: $('#loginPassword'), test: v => v.length >= 6 },
      ];
      let valid = true;
      rules.forEach(r => {
        const group = r.el.closest('.form-group');
        if (!r.test(r.el.value)) { group.classList.add('error'); valid = false; }
        else group.classList.remove('error');
      });
      if (!valid) return;
      showToast('Logged in successfully! (demo only)', 'success');
    });

    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      const rules = [
        { el: $('#signupName'), test: v => v.trim().length >= 2 },
        { el: $('#signupPhone'), test: v => /^[6-9]\d{9}$/.test(v.trim()) },
        { el: $('#signupEmail'), test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        { el: $('#signupPassword'), test: v => v.length >= 6 },
      ];
      let valid = true;
      rules.forEach(r => {
        const group = r.el.closest('.form-group');
        if (!r.test(r.el.value)) { group.classList.add('error'); valid = false; }
        else group.classList.remove('error');
      });
      if (!valid) return;
      showToast('Account created successfully! (demo only)', 'success');
      signupForm.reset();
    });
  }

  /* ---------------------------------------------------------
     INIT
  --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    renderCategories();
    renderPopular();
    initHeroSearch();
    initServicesPage();
    applyIncomingQuery();
    initBookingModal();
    initContactForm();
    initAccordion();
    initAuthPage();
    initScrollReveal();
  });
})();
