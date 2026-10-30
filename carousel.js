document.addEventListener('DOMContentLoaded', () => {
  // Keep all navigation in the six-section home experience functional.
  const trustedPartners = document.querySelector('.client-marquee');
  const appGallery = document.querySelector('.app-gallery');
  if (trustedPartners && appGallery) trustedPartners.insertAdjacentElement('afterend', appGallery);
  document.querySelector('.app-gallery')?.setAttribute('id', 'app-gallery');
  const appDemoVisual = document.querySelector('.workspace-visual');
  if (false && appDemoVisual) {
    const assetBase = window.location.pathname.startsWith('/index/') ? '../assets' : 'assets';
    const attendanceImage = `${assetBase}/mobile-app/photo_2026-09-10_17-29-18.jpg`;
    const officeInImage = `${assetBase}/mobile-app/photo_2026-09-10_15-36-44.webp`;
    appDemoVisual.classList.add('mobile-app-demo');
    appDemoVisual.innerHTML = `
      <div class="mobile-app-device mobile-app-home">
        <img src="${attendanceImage}" alt="OneHRM mobile attendance screen" width="928" height="2048" />
        <button class="office-in-hotspot" type="button" aria-label="Open the Office In location screen"><span>Office In</span></button>
      </div>
      <div class="office-in-popover" hidden aria-hidden="true">
        <div class="mobile-app-device mobile-app-location" role="dialog" aria-modal="true" aria-label="Office In location screen">
          <img src="${officeInImage}" alt="OneHRM Office In location screen" width="928" height="2048" />
          <button class="office-in-close" type="button" aria-label="Return to attendance screen">←</button>
        </div>
      </div>`;

    const officeInHotspot = appDemoVisual.querySelector('.office-in-hotspot');
    const officeInPopover = appDemoVisual.querySelector('.office-in-popover');
    const officeInClose = appDemoVisual.querySelector('.office-in-close');
    const openOfficeIn = () => {
      officeInPopover.hidden = false;
      officeInPopover.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => officeInPopover.classList.add('is-open'));
      officeInClose.focus();
    };
    const closeOfficeIn = () => {
      officeInPopover.classList.remove('is-open');
      officeInPopover.setAttribute('aria-hidden', 'true');
      window.setTimeout(() => { officeInPopover.hidden = true; }, 180);
      officeInHotspot.focus();
    };
    officeInHotspot.addEventListener('click', openOfficeIn);
    officeInClose.addEventListener('click', closeOfficeIn);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !officeInPopover.hidden) closeOfficeIn();
    });
  }
  document.querySelectorAll('a[href="#demo"]').forEach((link) => {
    link.href = 'mailto:softfac@tfp.com.my?subject=OneHRM%20demo%20request';
  });

  const featuresHeading = document.querySelector('.features .section-intro h2');
  if (featuresHeading) featuresHeading.innerHTML = 'Less admin.<br><em>More meaningful work.</em>';

  const featuresSection = document.querySelector('.features');
  if (featuresSection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const particleCanvas = document.createElement('canvas');
    particleCanvas.className = 'particles-background';
    particleCanvas.setAttribute('aria-hidden', 'true');
    featuresSection.prepend(particleCanvas);

    const context = particleCanvas.getContext('2d');
    const pointer = { x: -1000, y: -1000 };
    let particles = [];
    let frameId;

    const setCanvasSize = () => {
      const bounds = featuresSection.getBoundingClientRect();
      const density = window.devicePixelRatio || 1;
      particleCanvas.width = Math.round(bounds.width * density);
      particleCanvas.height = Math.round(bounds.height * density);
      particleCanvas.style.width = `${bounds.width}px`;
      particleCanvas.style.height = `${bounds.height}px`;
      context.setTransform(density, 0, 0, density, 0, 0);
      particles = Array.from({ length: Math.min(92, Math.max(46, Math.round(bounds.width / 17))) }, () => ({
        x: Math.random() * bounds.width,
        y: Math.random() * bounds.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.6 + 1,
      }));
    };

    const drawParticles = () => {
      const width = particleCanvas.clientWidth;
      const height = particleCanvas.clientHeight;
      context.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        for (let next = index + 1; next < particles.length; next += 1) {
          const other = particles[next];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 142) {
            context.beginPath();
            context.strokeStyle = `rgba(177, 90, 202, ${0.2 * (1 - distance / 142)})`;
            context.lineWidth = 1;
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }

        const pointerDistance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
        if (pointerDistance < 180) {
          context.beginPath();
          context.strokeStyle = `rgba(177, 90, 202, ${0.48 * (1 - pointerDistance / 180)})`;
          context.lineWidth = 1.1;
          context.moveTo(particle.x, particle.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }

        context.beginPath();
        context.fillStyle = 'rgba(177, 90, 202, .58)';
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
      frameId = window.requestAnimationFrame(drawParticles);
    };

    featuresSection.addEventListener('pointermove', (event) => {
      const bounds = featuresSection.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
    });
    featuresSection.addEventListener('pointerleave', () => { pointer.x = -1000; pointer.y = -1000; });
    window.addEventListener('resize', setCanvasSize, { passive: true });
    setCanvasSize();
    drawParticles();
    window.addEventListener('beforeunload', () => window.cancelAnimationFrame(frameId), { once: true });
  }

  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);
  textNodes.forEach((node) => { node.nodeValue = node.nodeValue.replace(/one\s+hrm/gi, 'OneHRM'); });
  document.querySelectorAll('[aria-label], [title], [alt]').forEach((element) => {
    for (const attribute of ['aria-label', 'title', 'alt']) {
      const value = element.getAttribute(attribute);
      if (value) element.setAttribute(attribute, value.replace(/one\s+hrm/gi, 'OneHRM'));
    }
  });

  const socialLinks = document.querySelector('.social-links');
  if (socialLinks) {
    socialLinks.innerHTML = `<a href="#facebook" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.6 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.8V13h2.7v8h3.1Z" fill="currentColor"/></svg></a><a href="#instagram" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg></a><a href="#youtube" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2C22 15 22 12 22 12s0-3-.4-4.8Z" fill="currentColor"/><path d="m10 15.4 5-3.4-5-3.4v6.8Z" fill="#39383a"/></svg></a>`;
  }

  const pricingSection = document.querySelector('.pricing');
  if (pricingSection && !pricingSection.querySelector('.pricing-flow-layer')) {
    pricingSection.insertAdjacentHTML('afterbegin', `<div class="pricing-flow-layer" aria-hidden="true"><svg viewBox="0 0 1600 900" preserveAspectRatio="none"><defs><pattern id="pricing-grid-left" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.35"/></pattern><pattern id="pricing-grid-right" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1"/></pattern><path id="pricing-flow-left" d="M-60 470C105 365 190 590 330 505S430 450 500 500"/><path id="pricing-flow-top" d="M1090-35C1170 120 1325 105 1660 230"/><path id="pricing-flow-bottom" d="M1240 845C1360 735 1480 800 1660 690"/></defs><g class="pricing-flow-lines"><use href="#pricing-flow-left"/><path d="M-45 540C98 450 190 655 330 573S423 535 468 570" class="dashed"/><path d="M-35 397C95 328 190 438 302 411"/><use href="#pricing-flow-top"/><path d="M1140-30C1202 164 1372 127 1640 292" class="dashed"/><path d="M1206 27C1278 183 1425 148 1640 360"/><use href="#pricing-flow-bottom"/><path d="M1182 812C1328 710 1468 765 1655 642" class="dashed"/></g><g class="pricing-flow-nodes"><circle cx="138" cy="488" r="5"/><circle cx="258" cy="552" r="7" class="outlined"/><circle cx="1248" cy="131" r="5"/><circle cx="1400" cy="151" r="7" class="outlined"/><circle cx="1420" cy="754" r="5"/><circle cx="1538" cy="713" r="7" class="outlined"/></g><rect x="46" y="78" width="160" height="124" rx="12" class="pricing-dot-grid left"/><rect x="1430" y="375" width="118" height="142" rx="12" class="pricing-dot-grid right"/></svg></div>`);
  }
  if (pricingSection && !pricingSection.querySelector('.pricing-money-scene')) {
    pricingSection.insertAdjacentHTML('afterbegin', '<div class="pricing-money-scene" aria-hidden="true"><i class="pricing-money coin coin-bottom"></i><i class="pricing-money coin coin-upper-left"></i><i class="pricing-money coin coin-upper-right"></i><i class="pricing-money banknote banknote-right"></i><i class="pricing-money banknote banknote-left"></i><i class="pricing-money coin coin-small-left"></i><i class="pricing-money coin coin-small-right"></i><i class="pricing-money currency-symbol symbol-top">RM</i><i class="pricing-money currency-symbol symbol-bottom">RM</i></div>');
  }

  const testimonial = document.querySelector('.quote');
  if (testimonial) {
    const reviews = [
      { name: 'Aina R.', role: 'HR Manager', text: 'Everything our team needs is finally in one clear place.', offset: -25 },
      { name: 'Daniel K.', role: 'Operations Lead', text: 'The everyday admin work now feels simple and organised.', offset: 20 },
      { name: 'Priya S.', role: 'People Partner', text: 'Our people get answers faster and our HR team has more time.', offset: -8 },
      { name: 'Farid M.', role: 'Finance Manager', text: 'A genuinely smooth experience for payroll and approvals.', offset: 28 },
      { name: 'Mei L.', role: 'Office Manager', text: 'Easy to use, dependable, and made for how we really work.', offset: -18 },
    ];
    const renderReview = (review, index, duplicate = false) => `<article class="map-testimonial-card${index === 0 ? ' is-active' : ''}" data-review="${index}" style="--card-offset:${review.offset}px"${duplicate ? ' aria-hidden="true"' : ''}><span class="map-stars" aria-label="5 out of 5 stars">★★★★★</span><p>${review.text}</p><div class="map-card-author"><b>${review.name}</b><small>${review.role}</small></div></article>`;
    const cards = reviews.map((review, index) => renderReview(review, index)).join('');
    const duplicateCards = reviews.map((review, index) => renderReview(review, index, true)).join('');
    testimonial.className = 'quote map-testimonials';
    testimonial.innerHTML = `<div class="map-testimonials-heading"><p class="eyebrow"><span></span> WHAT OUR CUSTOMERS SAY</p><h2>OneHRM feels like it was made by people who actually <span class="testimonial-highlight">understand what a great workplace feels like.</span></h2><p>Trusted by teams who want a simpler, more connected way to work.</p></div><div class="map-stage"><svg class="map-background" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="map-dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15"/></pattern></defs><path d="M48 112c37-45 105-63 158-32 28 16 33 48 70 61 32 11 45 41 31 69-20 37-85 33-115 64-37 37-118 20-143-30-19-37-29-102-1-132ZM405 49c57-32 153-24 207 20 41 33 14 65-19 85-47 29-37 70-77 99-43 31-111 13-136-28-23-37-16-93 25-121ZM755 72c78-34 188-2 229 54 23 32-5 55-40 58-39 3-38 36-70 51-49 23-117-7-132-50-16-45-26-92 13-113ZM1018 238c52-29 118-14 139 24 22 42-16 94-68 91-48-2-102-31-97-72 3-22 11-34 26-43ZM613 266c42-27 100-20 131 12 28 29 12 71-20 87-39 20-100 7-123-24-20-27-13-58 12-75Z"/></svg><svg class="map-routes" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><path d="M146 248C293 151 370 271 500 209S690 108 818 173s139 136 247 71"/><path d="M382 88c122 83 193 69 282 10s202-53 335 63"/><circle cx="146" cy="248" r="5"/><circle cx="500" cy="209" r="5"/><circle cx="818" cy="173" r="5"/><circle cx="1065" cy="244" r="5"/></svg><i class="map-pin pin-one" data-review="0" aria-hidden="true"></i><i class="map-pin pin-two" data-review="1" aria-hidden="true"></i><i class="map-pin pin-three" data-review="2" aria-hidden="true"></i><i class="map-pin pin-four" data-review="3" aria-hidden="true"></i><i class="map-pin pin-five" data-review="4" aria-hidden="true"></i><div class="map-carousel-viewport"><div class="map-testimonial-track">${cards}${duplicateCards}</div></div></div>`;
    const stage = testimonial.querySelector('.map-stage');
    const setActiveReview = (index) => {
      const active = (index + reviews.length) % reviews.length;
      testimonial.querySelectorAll('.map-testimonial-card').forEach((card) => card.classList.toggle('is-active', Number(card.dataset.review) === active));
      testimonial.querySelectorAll('.map-pin').forEach((pin) => pin.classList.toggle('is-active', Number(pin.dataset.review) === active));
      testimonial.dataset.activeReview = String(active);
    };
    testimonial.querySelectorAll('.map-testimonial-card').forEach((card) => {
      const cardIndex = Number(card.dataset.review);
      card.addEventListener('click', () => setActiveReview(cardIndex));
      card.addEventListener('mouseenter', () => testimonial.querySelectorAll('.map-pin').forEach((pin) => pin.classList.toggle('is-hovered', Number(pin.dataset.review) === cardIndex)));
      card.addEventListener('mouseleave', () => testimonial.querySelectorAll('.map-pin').forEach((pin) => pin.classList.remove('is-hovered')));
    });
    stage?.addEventListener('mouseenter', () => testimonial.classList.add('is-paused'));
    stage?.addEventListener('mouseleave', () => testimonial.classList.remove('is-paused'));
    setActiveReview(0);
  }

  const faqIntro = document.querySelector('.faq > div:first-child');
  if (faqIntro && !faqIntro.querySelector('.faq-question-graphic')) {
    faqIntro.classList.add('faq-intro');
    faqIntro.insertAdjacentHTML('beforeend', '<div class="faq-question-graphic" aria-hidden="true"><img src="assets/faq-question-graphic.png" loading="lazy" decoding="async" alt="" /></div>');
  }

  const workspaceVisual = document.querySelector('.workspace-visual');
  const workspaceCopy = document.querySelector('.workspace-copy');
  if (workspaceVisual && workspaceCopy && !workspaceVisual.classList.contains('mobile-app-demo')) {
    workspaceVisual.innerHTML = `<div class="app-orb" aria-hidden="true"></div><div class="app-phone"><div class="phone-status"><span>9:41</span><i></i><span>•••</span></div><div class="phone-greeting"><span>ONEHRM WORKSPACE</span><strong>Good morning, Ariena</strong><small>Wednesday, 11 September</small></div><section class="phone-attendance"><div><span>Today’s attendance</span><strong>Office day not started</strong></div><button type="button" class="phone-checkin" aria-label="Record Office In attendance">Office In</button></section><div class="phone-actions" role="group" aria-label="OneHRM mobile actions"><button type="button" data-phone-view="attendance" aria-pressed="true">Attendance</button><button type="button" data-phone-view="leave" aria-pressed="false">Leave</button><button type="button" data-phone-view="activities" aria-pressed="false">Daily Activities</button></div><section class="phone-panel"><span>GEO-FENCED ATTENDANCE</span><strong>Ready when you are</strong><p>Record your Office In within your approved office area.</p></section><section class="phone-upcoming"><span>UPCOMING LEAVE</span><strong>Annual leave · 24 Sep</strong><small>Approved by your manager</small></section></div><div class="phone-geo-status"><i></i><span><strong>Within office geo-fence</strong><small>Location ready</small></span></div><div class="phone-verified-status" hidden><i>✓</i><span><strong>Location verified</strong><small>You’re all set!</small></span></div>`;

    workspaceVisual.querySelector('.phone-upcoming')?.remove();
    const checkIn = workspaceVisual.querySelector('.phone-checkin');
    const verified = workspaceVisual.querySelector('.phone-verified-status');
    const attendanceText = workspaceVisual.querySelector('.phone-attendance strong');
    const panel = workspaceVisual.querySelector('.phone-panel');
    const actionButtons = [...workspaceVisual.querySelectorAll('[data-phone-view]')];
    const benefits = [...workspaceCopy.querySelectorAll('ul li')];
    if (benefits[2]) benefits[2].innerHTML = '<b>✓</b> View activity dates, times, descriptions, and previous activity history.';
    const actionVisuals = [
      { icon: '◷', label: 'Attendance' },
      { icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17"></path><path d="M5 21h14"></path><path d="M15 12h.01"></path></svg>', label: 'Leave' },
      { icon: '≡', label: 'Activity' },
    ];
    actionButtons.forEach((button, index) => {
      const visual = actionVisuals[index];
      button.innerHTML = `<i aria-hidden="true">${visual.icon}</i><span>${visual.label}</span>`;
      button.setAttribute('aria-label', `Show ${visual.label} details`);
    });
    const activityHistory = [
      { group: 'Today', date: '11 Sep 2026', time: '10:30 AM', title: 'Meeting with Supervisor', text: 'Daily activity recorded successfully.' },
    ];
    const views = {
      attendance: { label: 'GEO-FENCED ATTENDANCE', title: 'Ready when you are', text: 'Record your Office In within your approved office area.' },
      leave: { label: 'LEAVE REQUESTS', title: 'Leave made simple', text: 'Review requests, approvals and upcoming time away.' },
    };
    const renderActivities = () => {
      let group = '';
      const rows = activityHistory.map((activity) => {
        const heading = group === activity.group ? '' : `<b class="activity-day">${activity.group}</b>`;
        group = activity.group;
        return `${heading}<div class="activity-item"><div><small>${activity.date} · ${activity.time}</small><strong>${activity.title}</strong><span>${activity.text}</span></div></div>`;
      }).join('');
      panel.innerHTML = `<span>DAILY ACTIVITIES</span><div class="activity-history">${rows}</div>`;
    };
    const selectPhoneView = (view) => {
      actionButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.phoneView === view)));
      const selectedBenefit = { attendance: 0, leave: 1, activities: 2 }[view];
      if (selectedBenefit !== undefined) benefits.forEach((benefit, index) => benefit.setAttribute('aria-pressed', String(index === selectedBenefit)));
      if (view === 'attendance') {
        panel.innerHTML = '<span>GEO-FENCED ATTENDANCE</span><strong>Today’s attendance</strong><p>Office In is ready to record. Office Out is available after your shift. Location verification is active.</p>';
        return;
      }
      if (view === 'leave') {
        panel.innerHTML = '<span>LEAVE REQUESTS</span><strong>Annual leave · 24 Sep</strong><p>Leave type: Annual leave · Selected dates: 24–25 Sep · Status: Approved</p>';
        return;
      }
      if (view === 'activities') { renderActivities(); return; }
      const content = views[view];
      panel.innerHTML = `<span>${content.label}</span><strong>${content.title}</strong><p>${content.text}</p>`;
    };
    actionButtons.forEach((button) => button.addEventListener('click', () => selectPhoneView(button.dataset.phoneView)));
    checkIn?.addEventListener('click', () => {
      if (checkIn.classList.contains('is-checked')) return;
      checkIn.textContent = 'Office In ✓';
      checkIn.classList.add('is-checked');
      attendanceText.textContent = 'Office In · 08:54 AM';
      activityHistory.unshift({ group: 'Today', date: '11 Sep 2026', time: '08:54 AM', title: 'Office In', text: 'Geo-fenced attendance recorded successfully.' });
      verified.hidden = false;
      selectPhoneView('attendance');
    });
    benefits.forEach((benefit, index) => {
      const view = ['attendance', 'leave', 'activities'][index];
      benefit.classList.add('workspace-benefit');
      benefit.setAttribute('role', 'button');
      benefit.setAttribute('tabindex', '0');
      benefit.setAttribute('aria-pressed', String(index === 0));
      const activateBenefit = () => {
        benefits.forEach((item, itemIndex) => item.setAttribute('aria-pressed', String(itemIndex === index)));
        selectPhoneView(view);
      };
      benefit.addEventListener('click', activateBenefit);
      benefit.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activateBenefit(); }
      });
    });
  }

  const interactiveAppHome = document.querySelector('.workspace-visual');
  if (interactiveAppHome) {
    interactiveAppHome.classList.add('interactive-mobile-home');
    interactiveAppHome.innerHTML = `<div class="interactive-app-phone" aria-label="Interactive OneHRM mobile app preview">
      <div class="app-home-status"><span>9:41</span><i></i><span>▮▮▮</span></div>
      <div class="app-home-greeting"><span>ONEHRM WORKSPACE</span><strong>Good morning, Ariena</strong><small>Wednesday, 11 September</small></div>
      <section class="app-home-summary"><div><span>Today's attendance</span><strong class="app-attendance-state">Office day not started</strong></div><button type="button" data-app-action="office-in">Office In</button></section>
      <div class="app-home-metrics"><span><b class="app-time-state">--:--</b>Office in</span><span><b class="app-duration-state">00:00</b>Duration</span></div>
      <div class="app-action-grid" aria-label="OneHRM mobile app actions">
        <button type="button" data-app-action="office-in"><i>⌖</i><span>Office In</span></button>
        <button type="button" data-app-action="office-out"><i>⌁</i><span>Office Out</span></button>
        <button type="button" data-app-action="activity"><i>▤</i><span>Daily Activity</span></button>
        <button type="button" data-app-action="check-in"><i>✓</i><span>Check In</span></button>
        <button type="button" data-app-action="check-out"><i>↗</i><span>Check Out</span></button>
        <button type="button" data-app-action="portal"><i>◎</i><span>Web Portal</span></button>
      </div>
      <section class="app-home-screen" aria-live="polite"></section>
      <p class="app-home-toast" role="status" aria-live="polite"></p>
    </div>`;

    const phone = interactiveAppHome.querySelector('.interactive-app-phone');
    const screen = phone.querySelector('.app-home-screen');
    const attendanceState = phone.querySelector('.app-attendance-state');
    const timeState = phone.querySelector('.app-time-state');
    const durationState = phone.querySelector('.app-duration-state');
    const toast = phone.querySelector('.app-home-toast');
    const state = { checkedIn: false, checkedOut: false, activity: '', leaveSubmitted: false };
    let toastTimer;

    const showToast = (message) => {
      toast.textContent = message;
      toast.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
    };
    const refreshSummary = () => {
      attendanceState.textContent = state.checkedOut ? 'Office Out recorded' : state.checkedIn ? 'Office In · 08:54 AM' : 'Office day not started';
      timeState.textContent = state.checkedIn ? '08:54' : '--:--';
      durationState.textContent = state.checkedOut ? '08:06' : state.checkedIn ? '02:14' : '00:00';
    };
    const renderScreen = (view = 'home') => {
      const views = {
        home: `<span>GEO-FENCED ATTENDANCE</span><strong>Ready when you are</strong><p>Your location is within the approved office area. Choose an action to continue.</p>`,
        'office-in': `<span>OFFICE IN</span><strong>Confirm your location</strong><div class="app-location-card"><i>⌖</i><div><b>Wisma LMS, Kuala Lumpur</b><small>Within approved geo-fence</small></div></div><button type="button" class="app-screen-button" data-app-confirm="office-in">Confirm Office In</button>`,
        'office-out': `<span>OFFICE OUT</span><strong>Ready to end your shift?</strong><p>Your current session started at 08:54 AM.</p><button type="button" class="app-screen-button" data-app-confirm="office-out">Confirm Office Out</button>`,
        activity: `<span>DAILY ACTIVITY</span><strong>What are you working on?</strong><textarea class="app-activity-input" aria-label="Daily activity" placeholder="Add a short activity update">${state.activity}</textarea><button type="button" class="app-screen-button" data-app-confirm="activity">Save activity</button>`,
        'check-in': `<span>CHECK IN</span><strong>Quick check-in</strong><p>Location services are active and ready to verify your check-in.</p><button type="button" class="app-screen-button" data-app-confirm="office-in">Check in now</button>`,
        'check-out': `<span>CHECK OUT</span><strong>Quick check-out</strong><p>End today's session when your workday is complete.</p><button type="button" class="app-screen-button" data-app-confirm="office-out">Check out now</button>`,
        portal: `<span>WEB PORTAL</span><strong>Your portal is ready</strong><p>Open your full OneHRM workspace for requests, records and team updates.</p><button type="button" class="app-screen-button" data-app-confirm="portal">Open portal</button>`,
      };
      screen.innerHTML = views[view] || views.home;
      phone.querySelectorAll('[data-app-action]').forEach((button) => button.classList.toggle('is-active', button.dataset.appAction === view || (view === 'check-in' && button.dataset.appAction === 'office-in')));
    };
    phone.addEventListener('click', (event) => {
      const action = event.target.closest('[data-app-action]');
      if (action) { renderScreen(action.dataset.appAction); return; }
      const confirm = event.target.closest('[data-app-confirm]');
      if (!confirm) return;
      const task = confirm.dataset.appConfirm;
      if (task === 'office-in') {
        if (state.checkedIn) { showToast('Office In is already recorded.'); return; }
        state.checkedIn = true;
        refreshSummary(); renderScreen('home'); showToast('Office In recorded. Location verified.');
      } else if (task === 'office-out') {
        if (!state.checkedIn) { showToast('Please record Office In first.'); return; }
        state.checkedOut = true;
        refreshSummary(); renderScreen('home'); showToast('Office Out recorded successfully.');
      } else if (task === 'activity') {
        state.activity = screen.querySelector('.app-activity-input')?.value.trim() || 'Daily activity updated';
        renderScreen('home'); showToast('Daily activity saved.');
      } else if (task === 'portal') {
        showToast('OneHRM web portal is ready to open.');
      }
    });
    refreshSummary();
    renderScreen();
  }

  const capabilityGrid = document.querySelector('.capabilities .capability-grid');
  if (capabilityGrid) {
    const cards = [...capabilityGrid.querySelectorAll('article')];
    const viewport = document.createElement('div');
    const track = document.createElement('div');
    const controls = document.createElement('div');
    const previous = document.createElement('button');
    const next = document.createElement('button');
    const status = document.createElement('p');
    let current = 0;

    capabilityGrid.classList.add('capability-carousel');
    viewport.className = 'capability-carousel-window';
    track.className = 'capability-carousel-track';
    controls.className = 'capability-carousel-controls';
    previous.type = 'button'; previous.className = 'capability-carousel-button'; previous.setAttribute('aria-label', 'Show previous HR features'); previous.textContent = '← Previous';
    next.type = 'button'; next.className = 'capability-carousel-button'; next.setAttribute('aria-label', 'Show next HR features'); next.textContent = 'Next →';
    status.className = 'capability-carousel-status';

    cards.forEach((card) => track.append(card));
    viewport.append(track);
    controls.append(previous, status, next);
    capabilityGrid.replaceChildren(viewport, controls);

    const cardsPerView = () => window.innerWidth <= 800 ? 1 : 3;
    const update = () => {
      const perView = cardsPerView();
      const lastIndex = Math.max(0, cards.length - perView);
      current = Math.min(Math.max(current, 0), lastIndex);
      track.style.transform = `translateX(-${current * (100 / perView)}%)`;
      previous.disabled = current === 0;
      next.disabled = current === lastIndex;
      status.textContent = `${current + 1}–${Math.min(current + perView, cards.length)} of ${cards.length} features`;
    };

    previous.addEventListener('click', () => { current -= cardsPerView(); update(); });
    next.addEventListener('click', () => { current += cardsPerView(); update(); });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  const enhancedCapabilityGrid = document.querySelector('.capabilities .capability-grid');
  if (enhancedCapabilityGrid) {
    const cards = [...enhancedCapabilityGrid.querySelectorAll('article')];
    const viewport = document.createElement('div');
    const track = document.createElement('div');
    const controls = document.createElement('div');
    const previous = document.createElement('button');
    const next = document.createElement('button');
    const status = document.createElement('p');
    const indicators = document.createElement('div');
    const detailPanel = document.createElement('section');
    const featureDetails = [
      { tag: 'Unified employee hub', benefit: 'A single source of truth for your people.', description: 'Centralize employee records, profiles and essential information in one secure HR workspace.' },
      { tag: 'Real-time tracking', benefit: 'Accurate time data, wherever work happens.', description: 'Track employee attendance accurately with geo-fenced clock-ins and real-time workforce visibility.' },
      { tag: 'Smart approvals', benefit: 'Simple requests, clear decisions.', description: 'Simplify leave requests, approval workflows and configurable leave policies.' },
      { tag: 'Automated payroll', benefit: 'More confidence in every pay run.', description: 'Automate payroll processing while supporting Malaysian payroll requirements and compliance.' },
      { tag: 'Clear organization structure', benefit: 'Visibility across every team.', description: 'Structure departments, teams and reporting relationships through a clear organizational hierarchy.' },
      { tag: 'Unified HR platform', benefit: 'The essentials, working together.', description: 'Bring essential workforce operations together in a centralized HR system.' },
      { tag: 'HR insights', benefit: 'Make smarter workforce decisions.', description: 'Use detailed reports and workforce analytics to support better HR decisions.' },
      { tag: 'Talent management', benefit: 'Move candidates forward with clarity.', description: 'Manage recruitment, assessment and onboarding from one streamlined workflow.' },
    ];
    let current = 0;
    let active = 0;

    viewport.className = 'capability-carousel-window';
    track.className = 'capability-carousel-track';
    controls.className = 'capability-carousel-controls';
    previous.type = 'button'; previous.className = 'capability-carousel-button'; previous.setAttribute('aria-label', 'Show previous HR features'); previous.textContent = 'Previous';
    next.type = 'button'; next.className = 'capability-carousel-button'; next.setAttribute('aria-label', 'Show next HR features'); next.textContent = 'Next';
    status.className = 'capability-carousel-status';
    indicators.className = 'capability-carousel-indicators';
    indicators.setAttribute('aria-label', 'Feature carousel pages');
    detailPanel.className = 'capability-detail';
    detailPanel.setAttribute('aria-live', 'polite');

    cards.forEach((card, index) => {
      const number = String(index + 1).padStart(2, '0');
      card.classList.add('capability-card');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-pressed', 'false');
      card.insertAdjacentHTML('beforeend', `<span class="capability-number" aria-hidden="true">${number}</span><span class="capability-tag">${featureDetails[index].tag}</span>`);
      card.addEventListener('click', () => activate(index));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(index); }
      });
      track.append(card);
    });
    viewport.append(track);
    controls.append(previous, status, next);
    enhancedCapabilityGrid.replaceChildren(viewport, controls, indicators, detailPanel);

    const cardsPerView = () => window.innerWidth <= 700 ? 1 : window.innerWidth <= 1050 ? 2 : 3;
    const activate = (index) => {
      active = index;
      cards.forEach((card, cardIndex) => {
        const isActive = cardIndex === active;
        card.classList.toggle('is-active', isActive);
        card.setAttribute('aria-pressed', String(isActive));
      });
      const detail = featureDetails[active];
      const title = cards[active].querySelector('h3')?.textContent || '';
      detailPanel.innerHTML = `<div class="capability-detail-number">${String(active + 1).padStart(2, '0')}</div><div><p>${detail.benefit}</p><h3>${title}</h3><span>${detail.description}</span></div>`;
    };
    const renderIndicators = () => {
      const perView = cardsPerView();
      const pageCount = Math.ceil(cards.length / perView);
      const page = Math.floor(current / perView);
      indicators.replaceChildren(...Array.from({ length: pageCount }, (_, index) => {
        const indicator = document.createElement('button');
        indicator.type = 'button';
        indicator.className = 'capability-carousel-indicator';
        indicator.setAttribute('aria-label', `Show feature group ${index + 1}`);
        indicator.setAttribute('aria-current', String(index === page));
        indicator.addEventListener('click', () => { current = index * perView; activate(current); update(); });
        return indicator;
      }));
    };
    const update = () => {
      const perView = cardsPerView();
      const lastIndex = Math.max(0, Math.floor((cards.length - 1) / perView) * perView);
      current = Math.min(Math.max(current, 0), lastIndex);
      track.style.transform = `translateX(-${current * (100 / perView)}%)`;
      previous.disabled = current === 0;
      next.disabled = current === lastIndex;
      status.textContent = `${current + 1}\u2013${Math.min(current + perView, cards.length)} of ${cards.length} features`;
      renderIndicators();
      if (active < current || active >= current + perView) activate(current);
    };

    previous.addEventListener('click', () => { current -= cardsPerView(); update(); });
    next.addEventListener('click', () => { current += cardsPerView(); update(); });
    enhancedCapabilityGrid.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' && !previous.disabled) { event.preventDefault(); previous.click(); }
      if (event.key === 'ArrowRight' && !next.disabled) { event.preventDefault(); next.click(); }
    });
    window.addEventListener('resize', update, { passive: true });
    activate(0);
    update();
  }

  const featureVisuals = [
    '<div class="feature-visual people-visual" aria-hidden="true"><div class="profile-card"><i></i><b></b><small></small></div><div class="visual-chip chip-top"><em>◉</em><span></span></div><div class="visual-chip chip-bottom"><em>▤</em><span></span></div><div class="mini-people"><i></i><i></i><i></i></div></div>',
    '<div class="feature-visual time-visual" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="time-device"><i>◷</i><b>09:02</b><span></span></div><div class="orbit-node n-one"></div><div class="orbit-node n-two"></div><div class="orbit-node n-three"></div><div class="orbit-node n-four"></div></div>',
    '<div class="feature-visual payroll-visual" aria-hidden="true"><div class="pay-slip"><i>▣</i><b></b><span></span><span></span><span></span><strong></strong></div><div class="pay-bars"><i></i><i></i><i></i><i></i></div><div class="secure-badge">✓</div></div>'
  ];
  document.querySelectorAll('.feature-grid article[data-visual]').forEach((card, index) => {
    if (featureVisuals[index] && !card.querySelector('.feature-visual')) card.insertAdjacentHTML('afterbegin', featureVisuals[index]);
  });

  document.querySelector('.hero-art')?.insertAdjacentHTML('beforeend', '<div class="hero-feature feature-left"><i>⌖</i><span><small>SMART ATTENDANCE</small><strong>Geo-fenced check-ins</strong></span></div><div class="hero-feature feature-top"><i>✓</i><span><small>EASY LEAVE</small><strong>Apply. Approve. Done.</strong></span></div><div class="hero-feature feature-bottom"><i>RM</i><span><small>PAYROLL READY</small><strong>Automated &amp; compliant</strong></span></div>');

  const storeBadgeImages = document.querySelectorAll('.app-gallery .store-badge img');
  if (storeBadgeImages.length === 2) {
    storeBadgeImages[0].src = 'assets/store/google-play.png?v=20260910-2';
    storeBadgeImages[1].src = 'assets/store/app-store.png?v=20260910-2';
  }

  const concisePlans = [
    {
      description: 'For teams building a reliable HR foundation.',
      features: ['Up to 300 employees', 'Core HR & employee records', 'Attendance & leave management', 'Claims & holiday management']
    },
    {
      description: 'For teams ready to automate more.',
      features: ['Up to 600 employees', 'Everything in Basic', 'Payroll & role permissions', 'Advanced reports & administration']
    }
  ];
  document.querySelectorAll('.price-grid article').forEach((card, index) => {
    const plan = concisePlans[index];
    if (!plan) return;
    const limit = card.querySelector('.employee-limit');
    if (limit) limit.outerHTML = `<p class="plan-summary">${plan.description}</p>`;
    card.querySelector('h4')?.remove();
    const features = card.querySelector('ul');
    if (features) features.innerHTML = plan.features.map((feature) => `<li>${feature}</li>`).join('');
  });

  document.querySelectorAll('.comparison td').forEach((cell) => {
    if (cell.textContent.trim() === '—') {
      cell.textContent = '×';
      cell.classList.add('unavailable');
    }
  });

  const comparisonScroll = document.querySelector('.comparison-scroll');
  if (comparisonScroll && false) {
    const comparisonTable = comparisonScroll.querySelector('table');
    const comparisonRows = [...comparisonScroll.querySelectorAll('tbody tr')];
    const filters = document.createElement('div');
    const hint = document.createElement('p');
    const categories = {
      'All Features': () => true,
      'Core HR': (name) => ['Maximum employees', 'Employees', 'App Settings', 'Core HR'].includes(name),
      Management: (name) => ['Organization', 'Attendances', 'Holiday Management', 'Leave Management', 'Time Off Management', 'OfficeShifts'].includes(name),
      Tools: (name) => ['Dashboard', 'Daily Activities', 'Claim Management', 'Role Permissions', 'Payroll', 'Users Administration', 'Reports'].includes(name),
    };

    filters.className = 'comparison-filters';
    filters.setAttribute('aria-label', 'Filter plan features');
    hint.className = 'comparison-scroll-hint';
    hint.textContent = '↕ Scroll to explore all features';
    comparisonScroll.before(filters);
    comparisonScroll.after(hint);

    Object.entries(categories).forEach(([label, matches], index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'comparison-filter';
      button.textContent = label;
      button.setAttribute('aria-pressed', String(index === 0));
      button.addEventListener('click', () => {
        comparisonRows.forEach((row) => {
          const name = row.querySelector('th')?.textContent.trim() || '';
          row.hidden = !matches(name);
        });
        filters.querySelectorAll('button').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        comparisonScroll.scrollTop = 0;
      });
      filters.append(button);
    });

    if (comparisonTable) comparisonTable.setAttribute('aria-label', 'OneHRM plan comparison');
  }

  document.querySelector('.carousel-track')?.insertAdjacentHTML('afterbegin', '<figure class="slide"><img src="/assets/mobile-app/photo_2026-09-11_11-00-22.webp" alt="OneHRM employee dashboard" width="220" height="470" loading="lazy" decoding="async" /><figcaption><b>Your OneHRM dashboard</b><span>Access the everyday tools your people need in one familiar place.</span></figcaption></figure>');
  document.querySelector('.carousel-track')?.insertAdjacentHTML('beforeend', '<figure class="slide"><img src="/assets/mobile-app/photo_2026-09-11_11-09-05.webp" alt="OneHRM profile and settings menu" width="220" height="470" loading="lazy" decoding="async" /><figcaption><b>Your account, in control</b><span>Manage your profile, payslips, privacy settings, and account details with ease.</span></figcaption></figure>');

  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  const carouselWindow = carousel.querySelector('.carousel-window');
  if (carouselWindow && !carouselWindow.querySelector('.carousel-person')) {
    carouselWindow.insertAdjacentHTML('beforeend', '<img class="carousel-person" src="/assets/mobile-app-carousel-person-v2.webp" width="420" height="650" loading="lazy" decoding="async" alt="" aria-hidden="true" />');
  }

  const track = carousel.querySelector('.carousel-track');
  const slides = [...carousel.querySelectorAll('.slide')];
  const dots = carousel.querySelector('.carousel-dots');
  const status = carousel.querySelector('.carousel-status');
  const previous = carousel.querySelector('.previous');
  const next = carousel.querySelector('.next');
  let current = 0;
  let timer;
  let carouselInView = !('IntersectionObserver' in window);

  const navigation = document.createElement('div');
  navigation.className = 'carousel-navigation';
  const counter = document.createElement('span');
  counter.className = 'carousel-counter';
  counter.setAttribute('aria-hidden', 'true');
  // Keep only the two slide controls; pagination is intentionally not shown.
  dots.hidden = true;
  previous.before(navigation);
  navigation.append(previous, next);

  const slideDetails = [
    ['Dashboard', ['Your day', 'Quick actions', 'Team overview']],
    ['Daily activities', ['Date & time', 'Work description', 'Activity history']],
    ['Office check-in', ['Location aware', 'Office shifts', 'Secure check-in']],
    ['Attendance', ['Monthly view', 'Office time', 'Attendance history']],
    ['Workday overview', ['Daily activity', 'Office time', 'Your history']],
    ['Activity history', ['Recent updates', 'Clear records', 'Easy review']],
    ['Claims', ['Submit expenses', 'Track status', 'Fast approval']],
    ['Daily activity', ['Date & time', 'Work description', 'Easy updates']],
    ['Leave requests', ['Apply anytime', 'Approval status', 'Leave balance']],
    ['Account settings', ['Profile', 'Payslips', 'Privacy']],
  ];

  slides.forEach((slide, index) => {
    const [label, chips] = slideDetails[index] || ['OneHRM mobile', ['Simple', 'Secure', 'Connected']];
    const caption = slide.querySelector('figcaption');
    slide.dataset.feature = String(index + 1).padStart(2, '0');
    caption?.insertAdjacentHTML('afterbegin', `<p class="slide-kicker">FEATURE ${String(index + 1).padStart(2, '0')} · ${label}</p>`);
    caption?.insertAdjacentHTML('beforeend', `<div class="slide-tags">${chips.map((chip) => `<span>${chip}</span>`).join('')}</div>`);
  });

  slides.forEach((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button'; dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Show ${slide.querySelector('b').textContent}`);
    dot.addEventListener('click', () => { show(index); restart(); });
    dots.append(dot);
  });

  function show(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = 'none';
    slides.forEach((slide, i) => {
      const isCurrent = i === current;
      slide.setAttribute('aria-hidden', String(!isCurrent));
      slide.classList.toggle('is-current', isCurrent);
    });
    [...dots.children].forEach((dot, i) => dot.classList.toggle('active', i === current));
    carousel.style.setProperty('--current-slide', `'${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}'`);
    counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    status.textContent = `Showing ${current + 1} of ${slides.length}: ${slides[current].querySelector('b').textContent}`;
  }
  function restart() {
    clearInterval(timer);
    if (carouselInView) timer = setInterval(() => show(current + 1), 5000);
  }
  previous.addEventListener('click', () => { show(current - 1); restart(); });
  next.addEventListener('click', () => { show(current + 1); restart(); });

  let swipeStartX = 0;
  let swipeStartY = 0;
  carouselWindow?.addEventListener('touchstart', (event) => {
    const touch = event.changedTouches[0];
    swipeStartX = touch.clientX;
    swipeStartY = touch.clientY;
  }, { passive: true });
  carouselWindow?.addEventListener('touchend', (event) => {
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - swipeStartX;
    const deltaY = touch.clientY - swipeStartY;
    const swipeThreshold = 48;
    if (Math.abs(deltaX) < swipeThreshold || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    show(deltaX < 0 ? current + 1 : current - 1);
    restart();
  }, { passive: true });

  carousel.addEventListener('mouseenter', () => clearInterval(timer));
  carousel.addEventListener('mouseleave', restart);
  carousel.addEventListener('focusin', () => clearInterval(timer));
  carousel.addEventListener('focusout', restart);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      carouselInView = entry.isIntersecting;
      if (carouselInView) restart(); else clearInterval(timer);
    }, { rootMargin: '160px 0px' }).observe(carousel);
  }
  show(0); restart();

  const goUp = document.querySelector('.go-up[data-scroll-top]');
  if (goUp) {
    const updateGoUp = () => goUp.classList.toggle('visible', window.scrollY > 500);
    window.addEventListener('scroll', updateGoUp, { passive: true });
    goUp.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    updateGoUp();
  }

  const featureArtworkSection = document.querySelector('.features');
  if (featureArtworkSection) {
    const revealFeatureArtwork = () => featureArtworkSection.classList.add('visual-ready');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting) return;
        revealFeatureArtwork();
        observer.disconnect();
      }, { rootMargin: '500px 0px' }).observe(featureArtworkSection);
    } else {
      revealFeatureArtwork();
    }
  }
});
