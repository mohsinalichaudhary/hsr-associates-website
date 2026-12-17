/* ==========================================================================
   HSR Associates SMC Pvt Ltd. — Shared Multi-Page UI Interactions
   Zero external dependencies, defensive DOM checks across all 6 pages
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     0. Floating Home Header Scroll State (Index Hero Only)
     ------------------------------------------------------------------------ */
  const isHomePage = document.body.classList.contains('page-home');
  const siteHeader = document.getElementById('siteHeader');
  const heroSection = document.querySelector('.hero-immersive');

  if (isHomePage && siteHeader) {
    const syncHeaderScroll = () => {
      const threshold = heroSection ? Math.max(80, heroSection.offsetHeight - 100) : 80;
      siteHeader.classList.toggle('is-scrolled', window.scrollY > threshold);
    };

    syncHeaderScroll();
    window.addEventListener('scroll', syncHeaderScroll, { passive: true });
    window.addEventListener('resize', syncHeaderScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer (with Escape key dismissal)
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const closeMobileDrawer = () => {
    if (!menuBtn || !mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeMobileDrawer();
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Service Category Filter Tabs (index.html & services.html)
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll('[data-filter-tab]');
  const serviceCards = document.querySelectorAll('[data-service-category]');
  const filterCountEl = document.getElementById('serviceCountLabel');

  if (filterTabs.length > 0 && serviceCards.length > 0) {
    const updateFilter = (category) => {
      let visibleCount = 0;

      serviceCards.forEach((card) => {
        const cardCat = card.getAttribute('data-service-category');
        const matches = category === 'all' || cardCat === category;
        card.classList.toggle('is-hidden', !matches);
        if (matches) visibleCount += 1;
      });

      filterTabs.forEach((tab) => {
        const isActive = tab.getAttribute('data-filter-tab') === category;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });

      if (filterCountEl) {
        filterCountEl.textContent =
          visibleCount === 1
            ? 'Showing 1 specialized division'
            : `Showing ${visibleCount} specialized divisions`;
      }
    };

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        updateFilter(tab.getAttribute('data-filter-tab'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive 4-Step Process Switcher (index.html & how-it-works.html)
     ------------------------------------------------------------------------ */
  const processSteps = {
    consultation: {
      eyebrow: 'Step 01 — Client Brief & Objective',
      title: 'Structured consultation around your exact requirement',
      desc: 'Whether you are acquiring a residence, selling a plot, leasing out a property, or scheduling civil upkeep, we begin with a direct review of your target sector, timeline, and budget.',
      bullets: [
        'One-on-one briefing at our Sector I-8/4 office or via direct WhatsApp',
        'Sector shortlisting across CDA, Gulberg, DHA & Bahria Enclave',
        'Clear alignment on sale, purchase, rental, or maintenance scope'
      ],
      blueprintTitle: 'Advisory Intake',
      blueprintSub: 'Direct brief with Engr. Mohammad Tariq Shehzad & team'
    },
    verification: {
      eyebrow: 'Step 02 — Technical & Title Verification',
      title: 'Due diligence before any capital is committed',
      desc: 'Led by civil engineering oversight, we verify both paperwork standing and physical condition so buyers, sellers, and landlords never face avoidable surprises.',
      bullets: [
        'Allotment, transfer status & society file verification',
        'On-site structural, finishing, electrical & plumbing assessment',
        'Realistic market benchmark review prior to formal negotiation'
      ],
      blueprintTitle: 'Inspection & Title',
      blueprintSub: 'Engineering & documentation check across Islamabad'
    },
    transfer: {
      eyebrow: 'Step 03 — Negotiation & Documentation',
      title: 'Transparent terms, agreements & authority transfers',
      desc: 'Our team coordinates buyer-seller meetings, formal token and sale agreements, tenancy contracts, and transfer appointments with full procedural clarity.',
      bullets: [
        'Written sale agreements, bayana receipts & lease documentation',
        'Coordinated CDA, Gulberg, DHA & Bahria Enclave transfer scheduling',
        'Verified handover checklists with zero hidden fee ambiguity'
      ],
      blueprintTitle: 'Execution Desk',
      blueprintSub: 'Compliant paperwork & scheduled authority transfers'
    },
    maintenance: {
      eyebrow: 'Step 04 — House Maintenance & Ongoing Care',
      title: 'Qualified professional team for long-term property care',
      desc: 'Property value depends on upkeep. Our dedicated maintenance team handles post-handover repairs, tenant turnarounds, waterproofing, and preventive servicing.',
      bullets: [
        'Civil masonry, paint, tile, carpentry & structural repair work',
        'Electrical load checks, plumbing diagnostics & seasonal servicing',
        'Pre-lease readiness and periodic landlord inspection reports'
      ],
      blueprintTitle: 'Maintenance Unit',
      blueprintSub: 'Dedicated residential upkeep across Islamabad'
    }
  };

  const stepButtons = document.querySelectorAll('[data-process-step]');
  const stepEyebrow = document.getElementById('processEyebrow');
  const stepTitle = document.getElementById('processTitle');
  const stepDesc = document.getElementById('processDesc');
  const stepBullets = document.getElementById('processBullets');
  const blueprintTitle = document.getElementById('blueprintTitle');
  const blueprintSub = document.getElementById('blueprintSub');

  if (stepButtons.length > 0) {
    const renderProcessStep = (key) => {
      const data = processSteps[key];
      if (!data) return;

      stepButtons.forEach((btn) => {
        const active = btn.getAttribute('data-process-step') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (stepEyebrow) stepEyebrow.textContent = data.eyebrow;
      if (stepTitle) stepTitle.textContent = data.title;
      if (stepDesc) stepDesc.textContent = data.desc;
      if (blueprintTitle) blueprintTitle.textContent = data.blueprintTitle;
      if (blueprintSub) blueprintSub.textContent = data.blueprintSub;

      if (stepBullets) {
        stepBullets.innerHTML = '';
        data.bullets.forEach((item) => {
          const li = document.createElement('li');
          const mark = document.createElement('span');
          mark.className = 'process-check-mark';
          mark.setAttribute('aria-hidden', 'true');
          mark.textContent = '✓';
          const text = document.createElement('span');
          text.textContent = item;
          li.appendChild(mark);
          li.appendChild(text);
          stepBullets.appendChild(li);
        });
      }
    };

    stepButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderProcessStep(btn.getAttribute('data-process-step'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Consultation Form Pre-fill (via In-Page Buttons & URL Query Params)
     ------------------------------------------------------------------------ */
  const serviceSelect = document.getElementById('inquiryService');
  const zoneSelect = document.getElementById('inquiryZone');

  const applySelectValue = (selectEl, desired) => {
    if (!selectEl || !desired) return;
    const normalized = desired.trim().toLowerCase();
    const options = Array.from(selectEl.options);
    const exactMatch = options.find(
      (opt) => opt.value.trim().toLowerCase() === normalized || opt.textContent.trim().toLowerCase() === normalized
    );
    const partialMatch = options.find(
      (opt) => opt.value.trim().toLowerCase().includes(normalized)
    );
    const target = exactMatch || partialMatch;
    if (target) {
      selectEl.value = target.value;
      target.selected = true;
    }
  };

  const urlParams = new URLSearchParams(window.location.search);
  applySelectValue(serviceSelect, urlParams.get('service'));
  applySelectValue(zoneSelect, urlParams.get('zone'));

  document.querySelectorAll('[data-prefill-service]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      applySelectValue(serviceSelect, trigger.getAttribute('data-prefill-service'));
      applySelectValue(zoneSelect, trigger.getAttribute('data-prefill-zone'));
    });
  });

  /* ------------------------------------------------------------------------
     5. Copy Contact Detail Helpers
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy-value]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy-value');
      if (!value || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        /* Clipboard unavailable in restricted contexts */
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Consultation Form Submission (Direct WhatsApp & Email Dispatch)
     ------------------------------------------------------------------------ */
  const inquiryForm = document.getElementById('inquiryForm');
  const feedbackBox = document.getElementById('formFeedback');
  const emailSendBtn = document.getElementById('sendEmailBtn');

  if (inquiryForm) {
    const buildInquiryText = () => {
      const name = document.getElementById('clientName')?.value.trim() || '';
      const phone = document.getElementById('clientPhone')?.value.trim() || '';
      const service = serviceSelect?.value || 'General Real Estate Advisory';
      const zone = zoneSelect?.value || 'Islamabad';
      const details = document.getElementById('clientMessage')?.value.trim() || '';

      return {
        name,
        phone,
        service,
        zone,
        details,
        message: [
          'Assalam-o-Alaikum HSR Associates SMC Pvt Ltd.,',
          '',
          `Name: ${name}`,
          `Contact: ${phone}`,
          `Service Needed: ${service}`,
          `Preferred Area: ${zone}`,
          details ? `Details: ${details}` : ''
        ]
          .filter(Boolean)
          .join('\n')
      };
    };

    const showFeedback = (text) => {
      if (!feedbackBox) return;
      feedbackBox.textContent = text;
      feedbackBox.classList.add('is-visible');
    };

    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!inquiryForm.reportValidity()) return;

      const payload = buildInquiryText();
      const waUrl = `https://wa.me/923355399940?text=${encodeURIComponent(payload.message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showFeedback(
        `Prepared your ${payload.service} inquiry for ${payload.zone}. WhatsApp has been opened to +92 335-5399940.`
      );
    });

    if (emailSendBtn) {
      emailSendBtn.addEventListener('click', () => {
        if (!inquiryForm.reportValidity()) return;

        const payload = buildInquiryText();
        const subject = `HSR Associates Inquiry: ${payload.service} (${payload.zone})`;
        const mailtoUrl = `mailto:mtariqshehzad@gmail.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(payload.message)}`;
        window.location.href = mailtoUrl;
        showFeedback(
          `Prepared your email to mtariqshehzad@gmail.com regarding ${payload.service} in ${payload.zone}.`
        );
      });
    }
  }
});
