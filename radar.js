/**
 * Private Career & KTP Opportunity Radar
 * Client-Side Engine for Noah Useghan
 * Handles dynamic job listing, search/filter, application status tracking (localStorage),
 * and dynamic tailored pitch generation for KTP & Backend roles.
 */

(function () {
  'use strict';

  // Candidate context for tailored pitch generation
  const CANDIDATE = {
    name: "Noah Useghan",
    title: "Backend & Distributed Systems Engineer",
    email: "noahuseghan@gmail.com",
    portfolio: "https://unique-red.github.io",
    cv: "https://unique-red.github.io/Updated%20Noah%20Useghan%20CV.pdf",
    linkedin: "https://www.linkedin.com/in/noah-useghan-147814234/",
    github: "https://github.com/Unique-Red",
    publication: "The Role Of Artificial Intelligence In Managing Handwriting And Spelling Difficulties Among University Students With Perceived Specific Learning Disabilities (Jan 2026)",
    experienceYears: "4+",
    coreStack: "Python (FastAPI, Flask, Django), Golang, Rust, PostgreSQL, Redis, Docker, AWS, Distributed Architecture",
    leadership: "Panel Host at Flaskcon Africa, Member of Google Developer Group (GDG) Lagos"
  };

  // Verified achievements grounded strictly in portfolio career history
  const CANDIDATE_PROOF = [
    {
      id: "alerte",
      domains: ["geo_realtime", "backend", "yc_startup", "ai_ml", "ktp"],
      bullet: "Alerte Universal (Lead Backend, Oct 2024–Aug 2026): Architected the emergency-response backend from scratch through full App Distribution approval, including a real-time bounding-box geospatial trigger engine, 24h location logging, and a subscription-gated AI safety assistant."
    },
    {
      id: "agold",
      domains: ["backend", "healthtech", "ktp", "yc_startup", "fintech"],
      bullet: "Agoldresourcing (Lead Backend, UK Remote): Engineered the ECS Time Spine canonical cloud time reconciliation engine with real-time telemetry ingestion pipelines and interactive API documentation."
    },
    {
      id: "vitalink",
      domains: ["healthtech", "backend", "ktp", "geo_realtime", "yc_startup"],
      bullet: "VitalinkPlus (Fractional Backend, UK Remote): Directed a distributed team of 3 engineers building a 24/7 UK caregiver-senior health backend with high-frequency biometric time-series indexing, OAuth/MFA security, and dual-channel critical alerts."
    },
    {
      id: "cashom",
      domains: ["fintech", "backend", "yc_startup"],
      bullet: "Cashom (Backend Engineer): Built digital wallets, P2P transfers, and a proprietary escrow social payment engine for unregistered users with live payment gateways, rate limiting, and async task processing."
    },
    {
      id: "hex",
      domains: ["backend", "fintech", "yc_startup"],
      bullet: "Help Experience (HEx): Optimized relational DB extraction APIs cutting response times by 30%, automated bulk dataset pipelines lifting data reliability by 25%, and refactored MVP architecture increasing engagement by 20%."
    },
    {
      id: "redroute",
      domains: ["backend", "yc_startup", "geo_realtime"],
      bullet: "RedRoute Shortener: Built a FastAPI + Redis read-through caching service achieving sub-10ms redirects alongside relational geo-analytics."
    },
    {
      id: "ai_pub",
      domains: ["ktp", "ai_ml", "healthtech", "yc_startup"],
      bullet: "Published AI Research (Jan 2026): Co-authored peer-reviewed paper with university faculty on AI-assisted learning interventions (indexed on Zenodo/CERN, ResearchGate, and Academia.edu), demonstrating UKRI-ready research rigor."
    },
    {
      id: "efsa_admin",
      domains: ["support_admin"],
      bullet: "Executive Administration (EFSA General Secretary, 2024–2025): Directed official correspondence, scheduling, minute-taking, and operational records for 1,000+ members with strict accuracy and turnaround discipline."
    },
    {
      id: "tech_support",
      domains: ["support_admin"],
      bullet: "Technical Troubleshooting & Client Clarity: With 4+ years debugging production APIs and distributed systems, I diagnose user, portal, and billing/account edge cases rapidly and translate technical steps into clear, empathetic guidance."
    },
    {
      id: "community",
      domains: ["support_admin", "ktp", "ai_ml"],
      bullet: "Communication & Leadership: Panel session host/moderator for 4 tech leaders at Flaskcon Africa and active GDG Lagos contributor, experienced in clear stakeholder communication across engineering and non-technical audiences."
    }
  ];

  // State
  let jobsData = [];
  let currentCategory = 'all';
  let currentStatusFilter = 'all';
  let searchQuery = '';
  let only24h = false;
  let activeModalJob = null;
  let currentPitchMode = 'standard';

  // DOM Elements
  const jobsGrid = document.getElementById('radar-jobs-grid');
  const emptyState = document.getElementById('radar-empty-state');
  const searchInput = document.getElementById('radar-search-input');
  const statusFilterSelect = document.getElementById('radar-status-filter');
  const filterTabs = document.querySelectorAll('.radar-tab-btn');
  const totalCountEl = document.getElementById('radar-total-count');
  const lastUpdatedEl = document.getElementById('radar-last-updated');

  // Pitch Modal Elements
  const modal = document.getElementById('pitch-modal');
  const modalJobTitle = document.getElementById('modal-job-title');
  const modalJobOrg = document.getElementById('modal-job-org');
  const modalJobType = document.getElementById('modal-job-type');
  const pitchContextText = document.getElementById('pitch-context-text');
  const pitchModeBtns = document.querySelectorAll('.pitch-mode-btn');
  const pitchTextarea = document.getElementById('pitch-textarea');
  const copyPitchBtn = document.getElementById('btn-copy-pitch');
  const modalApplyBtn = document.getElementById('modal-apply-link');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  // Fallback data in case opened locally via file:// (CORS)
  const FALLBACK_JOBS = [
    {
      id: "ktp-41cf613901",
      title: "ML/AI Computer Vision Engineer (KTP Associate)",
      category: "KTP Associates",
      organization: "University of Portsmouth",
      location: "United Kingdom, UK (Hybrid/Onsite)",
      salary: "£34,000 - £42,000 + £4k Personal Training Budget",
      deadline: "Rolling / 3-4 Weeks",
      summary: "Innovative KTP Associate opportunity bridging academic research with commercial delivery. Includes a dedicated £4,000 personal development and training budget.",
      apply_url: "https://iuk-ktp.org.uk/job/ml-ai-computer-vision-engineer-ktp-associate/",
      match_score: 99,
      tags: ["KTP Associate", "Innovate UK", "UK University", "Research & Development", "Tech Bridge"],
      source: "Innovate UK KTP Portal"
    },
    {
      id: "ktp-5da54e0b80",
      title: "Artificial Intelligence & Machine Learning Engineer (KTP Associate)",
      category: "KTP Associates",
      organization: "University of Salford",
      location: "United Kingdom, UK (Hybrid/Onsite)",
      salary: "£34,000 - £42,000 + £4k Personal Training Budget",
      deadline: "Rolling / 3-4 Weeks",
      summary: "Innovative KTP Associate opportunity bridging academic research with commercial delivery. Includes a dedicated £4,000 personal development and training budget.",
      apply_url: "https://iuk-ktp.org.uk/job/artificial-intelligence-machine-learning-engineer-ktp-associate/",
      match_score: 98,
      tags: ["KTP Associate", "Innovate UK", "UK University", "Research & Development", "Tech Bridge"],
      source: "Innovate UK KTP Portal"
    },
    {
      id: "uk-remote-01",
      title: "Senior Backend Engineer (Python / Cloud)",
      category: "UK Remote Backend",
      organization: "Leading UK HealthTech / FinTech Partner",
      location: "United Kingdom (100% Remote)",
      salary: "£65,000 - £80,000",
      deadline: "Active",
      summary: "Architecting high-throughput microservices, data pipelines, and telemetry systems. Requires solid PostgreSQL, FastAPI/Flask, Docker, and distributed event-driven systems.",
      apply_url: "https://www.linkedin.com/jobs/",
      match_score: 96,
      tags: ["Python", "FastAPI", "PostgreSQL", "Docker", "UK Remote"],
      source: "Curated Remote Feeds"
    },
    {
      id: "global-remote-01",
      title: "Distributed Systems / Backend Engineer (Rust & Golang)",
      category: "Global Remote",
      organization: "Global Infrastructure & Web3 Lab",
      location: "Global Remote (Anywhere)",
      salary: "$90,000 - $125,000 USD",
      deadline: "Rolling",
      summary: "Developing mission-critical backend protocols, low-latency APIs, and scalable network services. Seeking hands-on experience in concurrency, telemetry, and resilient microservices.",
      apply_url: "https://wellfound.com/jobs",
      match_score: 95,
      tags: ["Rust", "Golang", "Microservices", "Global Remote"],
      source: "Curated Remote Feeds"
    }
  ];

  // Initialize
  async function init() {
    setupEventListeners();
    await loadJobsData();
    renderJobs();
    updateCategoryCounts();
    handleDeepLinkJob();
  }

  // Auto-open Pitch Modal when navigated from Telegram alert (?job=<id>)
  function handleDeepLinkJob() {
    try {
      const targetId = new URLSearchParams(window.location.search).get('job');
      if (!targetId) return;
      const job = jobsData.find(j => j.id === targetId);
      if (!job) return;
      const cardEl = document.querySelector(`.radar-job-card[data-job-id="${CSS.escape(targetId)}"]`);
      if (cardEl && typeof cardEl.scrollIntoView === 'function') {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      openPitchModal(job);
    } catch (e) {
      console.warn('Deep-link handling skipped:', e);
    }
  }

  // Load jobs from data/jobs.json
  async function loadJobsData() {
    try {
      const response = await fetch('data/jobs.json');
      if (!response.ok) throw new Error('HTTP status ' + response.status);
      const data = await response.json();
      jobsData = data.jobs || [];
      if (data.metadata && data.metadata.last_updated && lastUpdatedEl) {
        const dateObj = new Date(data.metadata.last_updated);
        lastUpdatedEl.textContent = dateObj.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        });
      }
    } catch (err) {
      console.warn('Could not load data/jobs.json directly (likely local file:// protocol), using built-in cache:', err);
      jobsData = FALLBACK_JOBS;
      if (lastUpdatedEl) {
        lastUpdatedEl.textContent = 'Oct 2026 (Local Cache)';
      }
    }
  }

  // Event Listeners
  function setupEventListeners() {
    // Category tabs
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCategory = tab.dataset.category || 'all';
        renderJobs();
      });
    });

    // Search input
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderJobs();
      });
    }

    // Status filter
    if (statusFilterSelect) {
      statusFilterSelect.addEventListener('change', (e) => {
        currentStatusFilter = e.target.value;
        renderJobs();
      });
    }

    // 24 Hours quick toggle
    const toggle24hBtn = document.getElementById('btn-toggle-24h');
    if (toggle24hBtn) {
      toggle24hBtn.addEventListener('click', () => {
        only24h = !only24h;
        toggle24hBtn.classList.toggle('active', only24h);
        renderJobs();
      });
    }

    // Modal close
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });

    // Copy pitch button
    if (copyPitchBtn) {
      copyPitchBtn.addEventListener('click', copyPitchToClipboard);
    }

    // Cover letter mode toggle (Standard vs Short Founder/YC)
    pitchModeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        setPitchMode(btn.dataset.pitchMode || 'standard');
      });
    });
  }

  function setPitchMode(mode) {
    currentPitchMode = mode === 'short' ? 'short' : 'standard';
    pitchModeBtns.forEach(b => {
      b.classList.toggle('active', (b.dataset.pitchMode || 'standard') === currentPitchMode);
    });
    if (activeModalJob && pitchTextarea) {
      pitchTextarea.value = generateTailoredStatement(activeModalJob, currentPitchMode);
      resetCopyButton();
    }
  }

  // Evaluate true <24h freshness using posted_at ISO timestamp or strict backend flag (never prose/summary)
  function isJobWithin24Hours(job) {
    if (job.posted_at) {
      const parsedMs = Date.parse(job.posted_at);
      if (!Number.isNaN(parsedMs)) {
        return (Date.now() - parsedMs) <= 24 * 3600 * 1000;
      }
    }
    if (typeof job.is_24h === 'boolean') {
      return job.is_24h;
    }
    const deadline = (job.deadline || '').toLowerCase();
    return /\b(hour|hours|minute|minutes|just now|moments|today)\b/.test(deadline);
  }

  function getJobAgeHours(job) {
    if (job.posted_at) {
      const parsedMs = Date.parse(job.posted_at);
      if (!Number.isNaN(parsedMs)) {
        return Math.max(0, (Date.now() - parsedMs) / 3600000);
      }
    }
    if (typeof job.age_hours === 'number') {
      return job.age_hours;
    }
    return 999999;
  }

  // Filter jobs based on active filters and sort newest-first
  function getFilteredJobs() {
    return jobsData.filter(job => {
      // Category match
      const cat = (job.category || '').toLowerCase();
      const loc = (job.location || '').toLowerCase();
      const title = (job.title || '').toLowerCase();
      const tags = (job.tags || []).map(t => t.toLowerCase());

      const matchesCategory = (currentCategory === 'all') ||
        (currentCategory === 'yc-startups' && (cat.includes('yc') || cat.includes('y combinator') || cat.includes('funded') || tags.some(t => t.includes('yc') || t.includes('y combinator') || t.includes('funded')))) ||
        (currentCategory === 'admin-support' && (cat.includes('support') || cat.includes('admin') || cat.includes('customer') || title.includes('support') || title.includes('admin') || title.includes('customer') || title.includes('assistant') || tags.some(t => t.includes('support') || t.includes('admin') || t.includes('customer')))) ||
        (currentCategory === 'ktp' && (cat.includes('ktp') || title.includes('ktp'))) ||
        (currentCategory === 'uk-remote' && (cat.includes('uk') || loc.includes('uk') || loc.includes('united kingdom') || loc.includes('london'))) ||
        (currentCategory === 'ng-roles' && (cat.includes('nigeria') || loc.includes('nigeria') || loc.includes('lagos') || loc.includes('🇳🇬'))) ||
        (currentCategory === 'visa-sponsored' && (cat.includes('visa') || title.includes('visa') || loc.includes('visa') || tags.some(t => t.includes('visa')))) ||
        (currentCategory === 'global-remote' && (cat.includes('remote') || cat.includes('global') || loc.includes('worldwide') || loc.includes('remote') || loc.includes('everywhere')));

      // Search match
      const query = searchQuery;
      const matchesSearch = !query ||
        job.title.toLowerCase().includes(query) ||
        job.organization.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.summary.toLowerCase().includes(query) ||
        (job.tags && job.tags.some(t => t.toLowerCase().includes(query)));

      // Status match (from localStorage)
      const savedStatus = getJobStatus(job.id);
      const matchesStatus = (currentStatusFilter === 'all') || (savedStatus === currentStatusFilter);

      // True 24 Hours filter match
      const matches24h = !only24h || isJobWithin24Hours(job);

      return matchesCategory && matchesSearch && matchesStatus && matches24h;
    }).sort((a, b) => {
      const a24 = isJobWithin24Hours(a);
      const b24 = isJobWithin24Hours(b);
      if (a24 !== b24) return a24 ? -1 : 1;
      const ageDiff = getJobAgeHours(a) - getJobAgeHours(b);
      if (Math.abs(ageDiff) > 0.1) return ageDiff;
      return (b.match_score || 0) - (a.match_score || 0);
    });
  }

  // Render jobs into grid
  function renderJobs() {
    if (!jobsGrid) return;

    const filtered = getFilteredJobs();

    if (totalCountEl) {
      totalCountEl.textContent = `${filtered.length} Opportunities`;
    }

    if (filtered.length === 0) {
      jobsGrid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    jobsGrid.innerHTML = filtered.map(job => {
      const status = getJobStatus(job.id);
      const isYc = (job.category || '').includes('YC') || (job.category || '').includes('Y Combinator') || (job.tags || []).some(t => t.toLowerCase().includes('yc') || t.toLowerCase().includes('y combinator') || t.toLowerCase().includes('funded'));
      const isSupport = !isYc && ((job.category || '').includes('Support') || (job.category || '').includes('Admin') || (job.title || '').toLowerCase().includes('support') || (job.title || '').toLowerCase().includes('admin') || (job.title || '').toLowerCase().includes('customer') || (job.title || '').toLowerCase().includes('assistant'));
      const isKtp = !isYc && !isSupport && (job.category.includes('KTP') || job.title.includes('KTP'));
      const isNg = !isYc && !isSupport && (job.category.includes('Nigeria') || job.location.includes('Nigeria') || job.location.includes('🇳🇬'));
      const isVisa = !isYc && !isSupport && (job.category.includes('Visa') || job.title.toLowerCase().includes('visa') || (job.tags && job.tags.some(t => t.toLowerCase().includes('visa'))));
      const isUk = !isYc && !isSupport && !isKtp && !isNg && !isVisa && (job.category.includes('UK') || job.location.includes('🇬🇧') || job.location.includes('United Kingdom'));

      const catClass = isYc ? 'cat-yc' : (isSupport ? 'cat-support' : (isKtp ? 'cat-ktp' : (isNg ? 'cat-ng' : (isVisa ? 'cat-visa' : (isUk ? 'cat-uk' : 'cat-remote')))));
      const catIcon = isYc ? 'fa-rocket' : (isSupport ? 'fa-headset' : (isKtp ? 'fa-graduation-cap' : (isNg ? 'fa-globe-africa' : (isVisa ? 'fa-plane-departure' : (isUk ? 'fa-flag' : 'fa-network-wired')))));
      const matchScore = job.match_score || 95;
      const matchClass = matchScore >= 95 ? 'match-high' : 'match-med';

      const is24h = isJobWithin24Hours(job);
      const badge24hHtml = is24h ? `<span class="badge-24h"><i class="fas fa-bolt"></i> Past 24h</span>` : '';

      const tagsHtml = (job.tags || []).slice(0, 4).map(tag =>
        `<span class="radar-tag">${escapeHtml(tag)}</span>`
      ).join('');

      return `
        <div class="radar-job-card" data-job-id="${job.id}">
          <div class="radar-card-top">
            <span class="radar-category-pill ${catClass}">
              <i class="fas ${catIcon}"></i> ${escapeHtml(job.category)}
            </span>
            <div style="display: flex; align-items: center; gap: 8px;">
              ${badge24hHtml}
              <span class="radar-match-badge ${matchClass}" title="Match based on Noah's backend systems & AI research background">
                <span class="match-pulse"></span> ${matchScore}% Match
              </span>
            </div>
          </div>

          <h3 class="radar-card-title">${escapeHtml(job.title)}</h3>

          <div class="radar-card-meta">
            <div class="meta-item org-name">
              <i class="fas fa-building"></i>
              <strong>${escapeHtml(job.organization)}</strong>
            </div>
            <div class="meta-item">
              <i class="fas fa-map-marker-alt"></i>
              <span>${escapeHtml(job.location)}</span>
            </div>
            <div class="meta-item">
              <i class="fas fa-money-bill-wave"></i>
              <span>${escapeHtml(job.salary || 'Competitive')}</span>
            </div>
            ${job.deadline ? `<div class="meta-item"><i class="fas fa-clock"></i><span>${escapeHtml(job.deadline)}</span></div>` : ''}
          </div>

          <p class="radar-card-summary">${escapeHtml(job.summary)}</p>

          <div class="radar-tags-list">
            ${tagsHtml}
          </div>

          <div class="radar-card-actions">
            <select class="status-tracker-select" data-job-id="${job.id}" aria-label="Tracking Status">
              <option value="none" ${status === 'none' ? 'selected' : ''}>Track Status...</option>
              <option value="saved" ${status === 'saved' ? 'selected' : ''}>⭐ Saved</option>
              <option value="applied" ${status === 'applied' ? 'selected' : ''}>📬 Applied</option>
              <option value="interviewing" ${status === 'interviewing' ? 'selected' : ''}>🎯 Interviewing</option>
              <option value="passed" ${status === 'passed' ? 'selected' : ''}>✕ Passed</option>
            </select>

            <button type="button" class="btn-primary btn-open-pitch" data-job-id="${job.id}">
              <i class="fas fa-magic"></i> Tailor Pitch
            </button>

            <a href="${job.apply_url}" target="_blank" rel="noopener noreferrer" class="btn-secondary radar-apply-btn">
              Apply <i class="fas fa-external-link-alt"></i>
            </a>
          </div>
        </div>
      `;
    }).join('');

    // Attach card event listeners
    attachCardListeners();
  }

  // Attach card event listeners
  function attachCardListeners() {
    // Status selectors
    document.querySelectorAll('.status-tracker-select').forEach(select => {
      select.addEventListener('change', (e) => {
        const jobId = e.target.dataset.jobId;
        const newStatus = e.target.value;
        setJobStatus(jobId, newStatus);

        // Visual indicator
        const card = e.target.closest('.radar-job-card');
        if (card) {
          card.style.borderColor = newStatus === 'applied' ? '#00ff9d' :
            newStatus === 'interviewing' ? '#ffd166' :
              newStatus === 'saved' ? '#00f0ff' : 'var(--border-cyber)';
        }
      });
    });

    // Pitch generator buttons
    document.querySelectorAll('.btn-open-pitch').forEach(btn => {
      btn.addEventListener('click', () => {
        const jobId = btn.dataset.jobId;
        const job = jobsData.find(j => j.id === jobId);
        if (job) openPitchModal(job);
      });
    });
  }

  // Update counts in tabs
  function updateCategoryCounts() {
    const total = jobsData.length;
    const ycCount = jobsData.filter(j => {
      const c = (j.category || '').toLowerCase();
      const tags = (j.tags || []).map(x => x.toLowerCase());
      return c.includes('yc') || c.includes('y combinator') || c.includes('funded') || tags.some(x => x.includes('yc') || x.includes('y combinator') || x.includes('funded'));
    }).length;
    const adminSupportCount = jobsData.filter(j => {
      const c = (j.category || '').toLowerCase();
      const t = (j.title || '').toLowerCase();
      const tags = (j.tags || []).map(x => x.toLowerCase());
      return c.includes('support') || c.includes('admin') || c.includes('customer') || t.includes('support') || t.includes('admin') || t.includes('customer') || t.includes('assistant') || tags.some(x => x.includes('support') || x.includes('admin') || x.includes('customer'));
    }).length;
    const ktpCount = jobsData.filter(j => {
      const c = (j.category || '').toLowerCase();
      const t = (j.title || '').toLowerCase();
      return c.includes('ktp') || t.includes('ktp');
    }).length;
    const ukCount = jobsData.filter(j => {
      const c = (j.category || '').toLowerCase();
      const l = (j.location || '').toLowerCase();
      return c.includes('uk') || l.includes('uk') || l.includes('united kingdom') || l.includes('london');
    }).length;
    const ngCount = jobsData.filter(j => {
      const c = (j.category || '').toLowerCase();
      const l = (j.location || '').toLowerCase();
      return c.includes('nigeria') || l.includes('nigeria') || l.includes('lagos') || l.includes('🇳🇬');
    }).length;
    const visaCount = jobsData.filter(j => {
      const c = (j.category || '').toLowerCase();
      const t = (j.title || '').toLowerCase();
      const tags = (j.tags || []).map(x => x.toLowerCase());
      return c.includes('visa') || t.includes('visa') || tags.some(x => x.includes('visa'));
    }).length;
    const globalCount = jobsData.filter(j => {
      const c = (j.category || '').toLowerCase();
      const l = (j.location || '').toLowerCase();
      return c.includes('remote') || c.includes('global') || l.includes('worldwide') || l.includes('remote') || l.includes('everywhere');
    }).length;

    const countAllEl = document.getElementById('count-all');
    const countYcEl = document.getElementById('count-yc-startups');
    const countAdminSupportEl = document.getElementById('count-admin-support');
    const countKtpEl = document.getElementById('count-ktp');
    const countUkEl = document.getElementById('count-uk-remote');
    const countNgEl = document.getElementById('count-ng-roles');
    const countVisaEl = document.getElementById('count-visa-sponsored');
    const countGlobalEl = document.getElementById('count-global-remote');

    if (countAllEl) countAllEl.textContent = total;
    if (countYcEl) countYcEl.textContent = ycCount;
    if (countAdminSupportEl) countAdminSupportEl.textContent = adminSupportCount;
    if (countKtpEl) countKtpEl.textContent = ktpCount;
    if (countUkEl) countUkEl.textContent = ukCount;
    if (countNgEl) countNgEl.textContent = ngCount;
    if (countVisaEl) countVisaEl.textContent = visaCount;
    if (countGlobalEl) countGlobalEl.textContent = globalCount;
  }

  // LocalStorage Helpers
  function getJobStatus(jobId) {
    try {
      return localStorage.getItem('noah_job_status_' + jobId) || 'none';
    } catch (e) {
      return 'none';
    }
  }

  function setJobStatus(jobId, status) {
    try {
      if (status === 'none') {
        localStorage.removeItem('noah_job_status_' + jobId);
      } else {
        localStorage.setItem('noah_job_status_' + jobId, status);
      }
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }

  // Open Tailored Pitch Modal
  function openPitchModal(job) {
    if (!modal) return;
    activeModalJob = job;

    const signals = extractJobSignals(job);
    const defaultMode = (signals.isYc && !signals.isSupport) ? 'short' : currentPitchMode;

    if (modalJobTitle) modalJobTitle.textContent = job.title;
    if (modalJobOrg) modalJobOrg.textContent = `${job.organization} · ${job.location}`;
    if (modalJobType) modalJobType.textContent = job.category;
    if (modalApplyBtn) modalApplyBtn.href = job.apply_url;

    if (pitchContextText) {
      const stackSummary = signals.matchedTech.length > 0
        ? `Matched skills: ${signals.matchedTech.slice(0, 5).join(', ')}`
        : 'Aligned with verified backend, research & operations portfolio';
      pitchContextText.innerHTML = `<strong>${escapeHtml(signals.domainLabel)}:</strong> ${escapeHtml(stackSummary)}.`;
    }

    // Sync toggle UI and populate precision cover letter
    currentPitchMode = defaultMode;
    pitchModeBtns.forEach(b => {
      b.classList.toggle('active', (b.dataset.pitchMode || 'standard') === currentPitchMode);
    });
    if (pitchTextarea) {
      pitchTextarea.value = generateTailoredStatement(job, currentPitchMode);
    }

    resetCopyButton();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // Extract domain, stack keywords, and region signals from a job object
  function extractJobSignals(job) {
    const title = (job.title || '').toLowerCase();
    const cat = (job.category || '').toLowerCase();
    const loc = (job.location || '').toLowerCase();
    const tags = (job.tags || []).map(t => t.toLowerCase());
    const rawSummary = (job.summary || '');
    const isCrawlerBoilerplate = /evaluated against noah|high alignment with noah|direct match with noah/i.test(rawSummary);
    const searchable = `${title} ${cat} ${tags.join(' ')} ${isCrawlerBoilerplate ? '' : rawSummary.toLowerCase()}`;

    const isYc = cat.includes('yc') || cat.includes('y combinator') || cat.includes('funded') || tags.some(t => t.includes('yc') || t.includes('funded'));
    const isSupport = !isYc && (cat.includes('support') || cat.includes('admin') || cat.includes('customer') || /\b(support|admin|administrative|customer|assistant|coordinator|operations specialist)\b/.test(title));
    const isKtp = !isYc && !isSupport && (cat.includes('ktp') || title.includes('ktp'));
    const isFintech = /\b(fintech|payment|payments|wallet|ledger|banking|escrow|billing|stripe|paystack|reconciliation)\b/.test(searchable);
    const isHealthtech = /\b(health|healthtech|biometric|clinical|medical|patient|care|telemetry)\b/.test(searchable);
    const isAi = /\b(ai|artificial intelligence|machine learning|ml|llm|nlp|computer vision|inference|rag|agents)\b/.test(searchable);
    const isGeo = /\b(geospatial|gis|location|real-time|realtime|streaming|notification|alert)\b/.test(searchable);

    let domain = 'backend';
    let domainLabel = 'Distributed Backend Engineering';
    if (isSupport) {
      domain = 'support_admin';
      domainLabel = 'Executive Admin & Client Support';
    } else if (isKtp) {
      domain = 'ktp';
      domainLabel = 'UK Innovate KTP Research Bridge';
    } else if (isFintech) {
      domain = 'fintech';
      domainLabel = isYc ? 'YC Fintech & Payments Systems' : 'Fintech & Ledger Engineering';
    } else if (isHealthtech) {
      domain = 'healthtech';
      domainLabel = 'HealthTech & Telemetry Systems';
    } else if (isAi) {
      domain = 'ai_ml';
      domainLabel = isYc ? 'YC Applied AI Engineering' : 'Applied AI & Data Systems';
    } else if (isGeo) {
      domain = 'geo_realtime';
      domainLabel = 'Real-Time & Geospatial Pipelines';
    } else if (isYc) {
      domain = 'yc_startup';
      domainLabel = 'YC Early-Stage Startup Engineering';
    }

    const skillCatalog = [
      ['python', 'Python'], ['fastapi', 'FastAPI'], ['flask', 'Flask'], ['django', 'Django'],
      ['golang', 'Golang'], ['go ', 'Golang'], ['rust', 'Rust'], ['postgresql', 'PostgreSQL'],
      ['postgres', 'PostgreSQL'], ['mysql', 'MySQL'], ['redis', 'Redis'], ['docker', 'Docker'],
      ['kubernetes', 'Kubernetes'], ['k8s', 'Kubernetes'], ['aws', 'AWS'], ['gcp', 'GCP'],
      ['rest', 'REST APIs'], ['api', 'APIs'], ['distributed', 'Distributed Systems'],
      ['microservices', 'Microservices'], ['ai', 'Applied AI/ML'], ['zendesk', 'Zendesk'],
      ['intercom', 'Intercom'], ['crm', 'CRM'], ['google workspace', 'Google Workspace'], ['excel', 'Excel']
    ];
    const matchedTech = [];
    for (const [needle, label] of skillCatalog) {
      if (searchable.includes(needle) && !matchedTech.includes(label)) {
        matchedTech.push(label);
      }
    }

    return {
      domain,
      domainLabel,
      matchedTech,
      isYc,
      isSupport,
      isKtp,
      isAi,
      isFintech,
      isHealthtech,
      isGeo,
      isUk: cat.includes('uk') || /\b(uk|united kingdom|london|manchester|edinburgh)\b/.test(loc),
      isNg: cat.includes('nigeria') || loc.includes('nigeria') || loc.includes('lagos'),
      requiresVisa: cat.includes('visa') || title.includes('visa') || tags.some(t => t.includes('visa'))
    };
  }

  function selectProofBullets(signals, count = 3) {
    const scored = CANDIDATE_PROOF.map((item, idx) => {
      let score = 0;
      if (item.domains[0] === signals.domain) score += 6;
      else if (item.domains.includes(signals.domain)) score += 3;
      if (signals.isYc && item.domains.includes('yc_startup')) score += 2;
      if (signals.isKtp && item.domains.includes('ktp')) score += 2;
      if (signals.isAi && item.id === 'ai_pub') score += 3;
      const lowerBullet = item.bullet.toLowerCase();
      for (const tech of signals.matchedTech) {
        if (lowerBullet.includes(tech.toLowerCase())) score += 1;
      }
      return { item, score, idx };
    });

    // Exclude support bullets from pure engineering roles and vice versa unless needed
    const filtered = scored.filter(entry => {
      if (signals.isSupport) return entry.item.domains.includes('support_admin');
      return !entry.item.domains.includes('support_admin');
    });

    filtered.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
    return filtered.slice(0, count).map(entry => entry.item.bullet);
  }

  function buildRoleAlignmentParagraph(job, signals) {
    const org = job.organization || 'your team';
    const techList = signals.matchedTech.length > 0
      ? signals.matchedTech.slice(0, 4).join(', ')
      : (signals.isSupport ? 'CRM/ticketing workflows, documentation, and technical triage' : 'Python (FastAPI/Django/Flask), PostgreSQL, Redis, and distributed APIs');

    if (signals.isSupport) {
      return `Your opening for ${job.title} at ${org} requires dependable administrative rigor, clear written communication, and rapid issue resolution across ${techList}. Having served as elected General Secretary for a 1,000+ member faculty association alongside 4+ years debugging production software systems, I resolve user and operational issues quickly while keeping records clean.`;
    }
    if (signals.isKtp) {
      return `This ${job.title} partnership with ${org} sits directly at the intersection of academic research and commercial software delivery. As both a published AI research co-author (Jan 2026) and a Backend Systems Engineer with 4+ years in ${techList}, I bring the UKRI documentation discipline and production deployment speed needed to deliver measurable commercial outcomes.`;
    }
    if (signals.isYc) {
      return `At ${org}'s stage, shipping reliable product quickly around ${techList} matters more than process overhead. Over the last 4+ years, I have owned backend platforms from initial architecture to production release, keeping APIs fast and telemetry observable under tight startup timelines.`;
    }
    return `Your ${job.title} opening at ${org} aligns directly with my 4+ years of production engineering in ${techList} and ${signals.domainLabel.toLowerCase()}. I specialize in designing fault-tolerant APIs, real-time data pipelines, and clean cloud reconciliation systems built for high uptime.`;
  }

  function buildAvailabilityLine(signals) {
    if (signals.isKtp || signals.requiresVisa) {
      return `Availability & Stack: Full UK overlap and immediate availability for interviews or technical assessments. Core stack: ${CANDIDATE.coreStack}.`;
    }
    if (signals.isUk) {
      return `Availability & Setup: Full UK business-hour overlap with redundant high-speed fiber connectivity. Core stack: ${signals.isSupport ? 'Google Workspace, Microsoft 365/Excel, Zendesk, Intercom, Notion, Slack' : CANDIDATE.coreStack}.`;
    }
    if (signals.isNg) {
      return `Availability & Setup: Based in Lagos (WAT / GMT+1) with immediate availability for remote or hybrid collaboration. Core stack: ${signals.isSupport ? 'CRM, Zendesk, Google Workspace, Excel, Notion, Slack' : CANDIDATE.coreStack}.`;
    }
    return `Availability & Setup: Redundant high-speed remote setup with strong overlap across UK, EU, and US time zones. Core stack: ${signals.isSupport ? 'Zendesk, Intercom, HubSpot, Google Workspace, Microsoft 365/Excel, Notion' : CANDIDATE.coreStack}.`;
  }

  // Precision Cover Letter Generator ('standard' | 'short')
  function generateTailoredStatement(job, mode = 'standard') {
    const signals = extractJobSignals(job);
    const org = job.organization || 'Hiring Team';
    const bullets = selectProofBullets(signals, mode === 'short' ? 2 : 3);

    const signature = [
      `${CANDIDATE.name}`,
      signals.isSupport
        ? 'Executive Administration & Technical Support Specialist'
        : 'Backend & Distributed Systems Engineer | AI Research Co-Author',
      `CV (PDF): ${CANDIDATE.cv}`,
      `Portfolio: ${CANDIDATE.portfolio} | GitHub: ${CANDIDATE.github}`,
      `LinkedIn: ${CANDIDATE.linkedin} | Email: ${CANDIDATE.email}`
    ].join('\n');

    if (mode === 'short') {
      const greeting = signals.isYc ? `Hi ${org} Founders & Team,` : `Hi ${org} Hiring Team,`;
      const techMention = signals.matchedTech.length > 0
        ? signals.matchedTech.slice(0, 4).join(', ')
        : (signals.isSupport ? 'Zendesk/CRM & executive ops' : 'Python, FastAPI, PostgreSQL & Redis');

      return `${greeting}

Applying for ${job.title}. I bring ${signals.isSupport ? 'executive administrative leadership (1,000+ member association) plus 4+ years of technical systems troubleshooting' : `4+ years of production backend ownership (${techMention}) and co-authored AI research (Jan 2026)`}:

• ${bullets[0]}
• ${bullets[1]}

${signals.isYc ? 'Happy to jump straight into a brief technical screen or practical build task this week.' : 'Happy to share system walkthroughs or complete a short practical task at your convenience.'}

Best,
${signature}`;
    }

    const salutation = signals.isKtp
      ? `Dear Selection Committee and Supervisors at ${org},`
      : (signals.isYc ? `Dear Founders and Hiring Team at ${org},` : `Dear Hiring Manager at ${org},`);

    const closing = signals.isSupport
      ? 'I would welcome the opportunity to discuss how I can remove administrative and customer support friction for your team, and I am happy to complete a sample ticket or operations trial task.'
      : 'I would welcome the opportunity to discuss how these architectural patterns translate to your roadmap, and I am glad to complete a focused technical assessment or architecture walkthrough.';

    return `Subject: Application for ${job.title} — ${CANDIDATE.name}

${salutation}

${buildRoleAlignmentParagraph(job, signals)}

Relevant Execution & Verified Results:
• ${bullets.join('\n• ')}

${buildAvailabilityLine(signals)}

${closing}

Sincerely,
${signature}`;
  }

  // Clipboard Copy
  async function copyPitchToClipboard() {
    if (!pitchTextarea || !copyPitchBtn) return;

    try {
      await navigator.clipboard.writeText(pitchTextarea.value);
      copyPitchBtn.innerHTML = '<i class="fas fa-check"></i> Copied to Clipboard!';
      copyPitchBtn.classList.add('btn-copied');
      setTimeout(resetCopyButton, 3000);
    } catch (err) {
      // Fallback
      pitchTextarea.select();
      document.execCommand('copy');
      copyPitchBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
      copyPitchBtn.classList.add('btn-copied');
      setTimeout(resetCopyButton, 3000);
    }
  }

  function resetCopyButton() {
    if (!copyPitchBtn) return;
    copyPitchBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Tailored Pitch';
    copyPitchBtn.classList.remove('btn-copied');
  }

  // Simple HTML Escaping
  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
