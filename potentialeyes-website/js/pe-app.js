/* ═══════════════════════════════════════════════════
   potential.eyes — pe-app.js  (v3)
   Interactions: scroll reveal, nav, 3-stage modal,
   bookshelf pilots, magazine stories, counters
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => PE_App.init());

const PE_App = {

  /* ─── STATE ─── */
  state: {
    currentStage: 1,       // 1, 2, 3, 'complete'
    pilotFilter: 'all',
    pilotsVisible: 6,
    storyFilter: 'all',
    countersAnimated: false,
    selectedPilotName: '',
    storyFormat: 'essay',
    generatedStory: '',
    inputs: {}             // accumulated across stages
  },

  /* ─────────────────────────────────────────────
     INIT
  ───────────────────────────────────────────── */
  init() {
    this.setHeroDate();
    this.initNav();
    this.initScrollReveal();
    this.initSilenceWave();
    this.renderStories();
    this.renderPilotGrid();
    this.renderTestimonials();
    this.initPilotFilters();
    this.initStoryTabs();
    this.initCounters();
    this.initModal();
    this.initHeroInputs();
    this.initPilotMore();
  },

  /* ─────────────────────────────────────────────
     HERO DATE
  ───────────────────────────────────────────── */
  setHeroDate() {
    const el = document.getElementById('heroDate');
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleDateString('ko-KR', { year:'numeric', month:'long', day:'numeric' });
  },

  /* ─────────────────────────────────────────────
     NAV
  ───────────────────────────────────────────── */
  initNav() {
    const nav = document.getElementById('mainNav');
    const hb  = document.getElementById('navHamburger');
    const mm  = document.getElementById('navMobileMenu');

    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    if (hb && mm) {
      hb.addEventListener('click', () => {
        const open = mm.classList.toggle('open');
        hb.setAttribute('aria-expanded', open);
      });
      mm.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => mm.classList.remove('open'));
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    });
  },

  /* ─────────────────────────────────────────────
     SCROLL REVEAL
  ───────────────────────────────────────────── */
  initScrollReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal-item').forEach(el => io.observe(el));

    // Counter trigger
    const board = document.querySelector('.stats-board');
    if (board) {
      const cio = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting && !this.state.countersAnimated) {
            this.animateCounters();
            cio.unobserve(e.target);
          }
        });
      }, { threshold: 0.3 });
      cio.observe(board);
    }
  },

  observeNew(parent) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    parent.querySelectorAll('.reveal-item').forEach(el => io.observe(el));
  },

  /* ─────────────────────────────────────────────
     SILENCE WAVE
  ───────────────────────────────────────────── */
  initSilenceWave() {
    const wave = document.getElementById('silenceWave');
    if (!wave) return;
    // The silence wave is a CSS repeating-linear-gradient,
    // add a subtle animated overlay via a child span
    const pulse = document.createElement('span');
    pulse.style.cssText = `position:absolute;inset:0;background:linear-gradient(to right,transparent 0%,rgba(138,134,128,.15) 50%,transparent 100%);animation:sweepWave 3.5s ease-in-out infinite;`;
    wave.style.position = 'relative';
    wave.appendChild(pulse);

    const style = document.createElement('style');
    style.textContent = `@keyframes sweepWave{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}`;
    document.head.appendChild(style);
  },

  /* ─────────────────────────────────────────────
     STORIES — Magazine Grid
  ───────────────────────────────────────────── */
  renderStories(filter = 'all') {
    const grid = document.getElementById('storyGrid');
    if (!grid) return;

    const filtered = filter === 'all'
      ? PE_DATA.stories
      : PE_DATA.stories.filter(s => s.format === filter);

    grid.innerHTML = '';
    filtered.forEach((story, i) => {
      const isLead = (i === 0 && filter === 'all');
      const card = document.createElement('div');
      card.className = `story-card ${isLead ? 'story-card--lead' : 'story-card--sm'} reveal-item`;
      card.setAttribute('data-id', story.id);
      card.innerHTML = `
        <div class="sc-meta">
          <span class="sc-fmt">${story.formatLabel}</span>
          <span class="sc-date">${story.date}</span>
        </div>
        <h3 class="sc-title">${story.title}</h3>
        <p class="sc-excerpt">${story.excerpt}</p>
        <div class="sc-footer">
          <span class="sc-author">${story.author}</span>
          <span class="sc-read">읽기 →</span>
        </div>
      `;
      card.addEventListener('click', () => this.openStoryModal(story));
      grid.appendChild(card);
    });

    this.observeNew(grid);
  },

  initStoryTabs() {
    const tabs = document.getElementById('storyTabs');
    if (!tabs) return;
    tabs.querySelectorAll('.story-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.querySelectorAll('.story-tab').forEach(t => t.classList.remove('story-tab--active'));
        tab.classList.add('story-tab--active');
        this.renderStories(tab.dataset.fmt);
      });
    });
  },

  /* ─────────────────────────────────────────────
     PILOT GRID — Book Covers (Bookshelf)
  ───────────────────────────────────────────── */
  renderPilotGrid(filter = 'all') {
    const grid = document.getElementById('pilotGrid');
    if (!grid) return;

    const filtered = filter === 'all'
      ? PE_DATA.pilots
      : PE_DATA.pilots.filter(p => p.domainKey === filter);

    const visible = filtered.slice(0, this.state.pilotsVisible);
    grid.innerHTML = '';

    visible.forEach((pilot, idx) => {
      const bookCard = this.createBookCard(pilot, idx);
      grid.appendChild(bookCard);
    });

    // Animate in with stagger
    requestAnimationFrame(() => {
      grid.querySelectorAll('.book-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transition = `opacity 500ms ease ${i * 80}ms, transform 500ms ease ${i * 80}ms`;
        requestAnimationFrame(() => { card.style.opacity = '1'; });
      });
    });
  },

  createBookCard(pilot, idx) {
    const wrapper = document.createElement('div');
    wrapper.className = 'book-card';
    wrapper.setAttribute('role', 'button');
    wrapper.setAttribute('tabindex', '0');
    wrapper.setAttribute('aria-label', `파일럿 상세: ${pilot.title}`);

    const totalR = Object.values(pilot.reactions).reduce((a, b) => a + b, 0);
    const isDark = ['book-cover--ink', 'book-cover--navy', 'book-cover--green', 'book-cover--brown', 'book-cover--rust'].includes(pilot.colorClass);
    const reactionClass = isDark ? '' : 'bc-reactions--dark';

    wrapper.innerHTML = `
      <div class="book-cover ${pilot.colorClass}">
        <div class="bc-top">
          <div class="bc-domain">${pilot.domain}</div>
          <span class="bc-status">${pilot.status}</span>
        </div>
        <div class="bc-middle">
          <div class="bc-title">${pilot.title}</div>
        </div>
        <div class="bc-bottom">
          <div class="bc-reactions ${reactionClass}">
            <span>관심 ${pilot.reactions.interest}</span>
            <span>협업 ${pilot.reactions.collab}</span>
            <span>거래 ${pilot.reactions.deal}</span>
          </div>
          <div class="bc-logo">potential.eyes</div>
        </div>
      </div>
      <div class="book-spine">${pilot.date} — ${pilot.domain}</div>
    `;

    wrapper.addEventListener('click', () => this.openPilotModal(pilot));
    wrapper.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') this.openPilotModal(pilot);
    });
    return wrapper;
  },

  initPilotFilters() {
    const filters = document.getElementById('pilotFilters');
    if (!filters) return;
    filters.querySelectorAll('.filter-tag').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.querySelectorAll('.filter-tag').forEach(b => b.classList.remove('filter-tag--active'));
        btn.classList.add('filter-tag--active');
        this.state.pilotFilter = btn.dataset.filter;
        this.renderPilotGrid(this.state.pilotFilter);
      });
    });
  },

  initPilotMore() {
    const btn = document.getElementById('pilotMoreBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      this.state.pilotsVisible += 3;
      this.renderPilotGrid(this.state.pilotFilter);
      const total = this.state.pilotFilter === 'all'
        ? PE_DATA.pilots.length
        : PE_DATA.pilots.filter(p => p.domainKey === this.state.pilotFilter).length;
      if (this.state.pilotsVisible >= total) btn.style.display = 'none';
    });
  },

  /* ─────────────────────────────────────────────
     TESTIMONIALS
  ───────────────────────────────────────────── */
  renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid) return;
    PE_DATA.testimonials.forEach(t => {
      const card = document.createElement('div');
      card.className = 'testimonial-card reveal-item';
      card.innerHTML = `
        <p class="test-quote">${t.quote}</p>
        <div class="test-meta">
          <div class="test-name">${t.name}</div>
          <div class="test-role">${t.role}</div>
          <span class="test-outcome">${t.outcome}</span>
        </div>
      `;
      grid.appendChild(card);
    });
    this.observeNew(grid);
  },

  /* ─────────────────────────────────────────────
     ANIMATED COUNTERS
  ───────────────────────────────────────────── */
  initCounters() {
    document.querySelectorAll('.stat-num').forEach(el => { el.textContent = '0'; });
  },

  animateCounters() {
    if (this.state.countersAnimated) return;
    this.state.countersAnimated = true;
    document.querySelectorAll('.stat-num').forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      if (isNaN(target)) return;
      const duration = 1600;
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - p) * (1 - p);
        el.textContent = Math.floor(eased * target).toLocaleString('ko-KR');
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString('ko-KR');
      };
      requestAnimationFrame(tick);
    });
  },

  /* ─────────────────────────────────────────────
     HERO / CTA INPUTS
  ───────────────────────────────────────────── */
  initHeroInputs() {
    const heroBtn = document.getElementById('heroBtn');
    const heroInput = document.getElementById('heroInput');
    const ctaBtn = document.getElementById('ctaBtn');
    const ctaInput = document.getElementById('ctaInput');
    const howBtn  = document.getElementById('howCtaBtn');

    const open = (prefill = '') => this.openInputModal(prefill);

    if (heroBtn)  heroBtn.addEventListener('click',  () => open(heroInput?.value?.trim()));
    if (ctaBtn)   ctaBtn.addEventListener('click',   () => open(ctaInput?.value?.trim()));
    if (howBtn)   howBtn.addEventListener('click',   () => open(''));

    if (heroInput) heroInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) open(heroInput.value.trim());
    });
  },

  /* ─────────────────────────────────────────────
     3-STAGE MODAL
  ───────────────────────────────────────────── */
  initModal() {
    const overlay  = document.getElementById('inputModal');
    const closeBtn = document.getElementById('modalClose');
    const prevBtn  = document.getElementById('modalPrev');
    const nextBtn  = document.getElementById('modalNext');

    if (!overlay) return;

    closeBtn.addEventListener('click', () => this.closeModal('inputModal'));
    overlay.addEventListener('click',  e => { if (e.target === overlay) this.closeModal('inputModal'); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { this.closeModal('inputModal'); this.closeModal('pilotModal'); this.closeModal('storyModal'); }
    });

    prevBtn.addEventListener('click', () => this.goStage(this.state.currentStage - 1));
    nextBtn.addEventListener('click', () => this.nextStageHandler());

    // Stage 1: name generation
    const genBtn = document.getElementById('genNameBtn');
    if (genBtn) genBtn.addEventListener('click', () => this.generateNames());

    // Stage 2: format buttons
    document.querySelectorAll('.sfmt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sfmt-btn').forEach(b => b.classList.remove('sfmt-btn--active'));
        btn.classList.add('sfmt-btn--active');
        this.state.storyFormat = btn.dataset.fmt;
        // Re-render story preview if already generated
        if (this.state.generatedStory) this.showStoryPreview(this.state.storyFormat);
      });
    });

    // Stage 3: chips
    this.initChips('targetChips', true);
    this.initChips('kpiChips', true);

    // Stage 3: pilot generate button
    const genPilotBtn = document.getElementById('genPilotBtn');
    if (genPilotBtn) genPilotBtn.addEventListener('click', () => this.generatePilot());

    // Complete close
    const completeClose = document.getElementById('completeCloseBtn');
    if (completeClose) completeClose.addEventListener('click', () => {
      this.closeModal('inputModal');
      document.getElementById('section-pilot')?.scrollIntoView({ behavior: 'smooth' });
    });
  },

  initChips(containerId, multi) {
    const c = document.getElementById(containerId);
    if (!c) return;
    c.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        if (!multi) {
          c.querySelectorAll('.chip').forEach(ch => ch.classList.remove('selected'));
          chip.classList.add('selected');
        } else {
          chip.classList.toggle('selected');
        }
      });
    });
  },

  openInputModal(prefill = '') {
    // Pre-fill stage 1 textarea
    const s1 = document.getElementById('s1Possibility');
    if (s1 && prefill) s1.value = prefill;

    this.state.currentStage = 1;
    this.state.inputs = { possibility: prefill };
    this.state.selectedPilotName = '';
    this.state.generatedStory = '';

    this.showStage(1);
    this.openModal('inputModal');
  },

  openModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
  },
  closeModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
    // Restore modal-nav if hidden
    const nav = document.getElementById('modalNav');
    if (nav) nav.style.display = '';
  },

  showStage(stage) {
    ['stage1','stage2','stage3','stageComplete'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });

    const stageId = stage === 'complete' ? 'stageComplete' : `stage${stage}`;
    const el = document.getElementById(stageId);
    if (el) el.style.display = 'block';

    this.state.currentStage = stage;
    this.updateModalProgress(stage);
    this.updateModalNav(stage);

    // Scroll modal to top
    const paper = document.getElementById('modalPaper');
    if (paper) paper.scrollTop = 0;
  },

  updateModalProgress(stage) {
    const fill  = document.getElementById('modalProgFill');
    const label = document.getElementById('modalProgLabel');
    const pct = stage === 'complete' ? 100 : (stage / 3) * 100;
    const lbl = stage === 'complete' ? '완료' : `${stage}단계 / 3단계`;
    if (fill)  fill.style.width = `${pct}%`;
    if (label) label.textContent = lbl;
  },

  updateModalNav(stage) {
    const prev = document.getElementById('modalPrev');
    const next = document.getElementById('modalNext');
    const nav  = document.getElementById('modalNav');

    if (stage === 'complete') {
      if (nav) nav.style.display = 'none';
      return;
    }
    if (nav) nav.style.display = '';
    if (prev) prev.style.visibility = stage > 1 ? 'visible' : 'hidden';
    if (next) {
      if (stage === 3) {
        next.textContent = '파일럿 등록 완료 →';
      } else {
        next.textContent = '다음 단계 →';
      }
    }
  },

  nextStageHandler() {
    const stage = this.state.currentStage;
    this.collectStageInputs(stage);

    if (stage === 1) {
      // Validate: need possibility text
      const poss = this.state.inputs.possibility || document.getElementById('s1Possibility')?.value;
      if (!poss || poss.trim().length < 5) {
        this.showToast('가능성을 최소 5자 이상 입력해주세요.');
        return;
      }
      this.goStage(2);
      this.startStoryGeneration();
    } else if (stage === 2) {
      this.goStage(3);
    } else if (stage === 3) {
      this.collectStageInputs(3);
      this.saveDraftToDB();
      this.showStage('complete');
      this.showToast('파일럿이 아카이브에 등록되었습니다 ◎');
    }
  },

  goStage(stage) {
    if (typeof stage === 'string' || (stage >= 1 && stage <= 3)) {
      this.showStage(stage);
    }
  },

  collectStageInputs(stage) {
    if (stage === 1) {
      this.state.inputs.possibility = document.getElementById('s1Possibility')?.value || '';
      this.state.inputs.timing      = document.getElementById('s1Timing')?.value || '';
      this.state.inputs.link        = document.getElementById('s1Link')?.value || '';
      this.state.inputs.domain      = document.getElementById('s1Domain')?.value || '';
      this.state.inputs.linkedin    = document.getElementById('s1LinkedIn')?.value || '';
      this.state.inputs.sns         = document.getElementById('s1SNS')?.value || '';
    } else if (stage === 2) {
      this.state.inputs.storyFormat = this.state.storyFormat;
      this.state.inputs.generatedStory = this.state.generatedStory;
    } else if (stage === 3) {
      this.state.inputs.hypothesis  = document.getElementById('s3Hypothesis')?.value || '';
      this.state.inputs.duration    = document.getElementById('s3Duration')?.value || '';
      this.state.inputs.format      = document.getElementById('s3Format')?.value || '';
      const targets = document.querySelectorAll('#targetChips .chip.selected');
      this.state.inputs.targetChips = Array.from(targets).map(c => c.dataset.val);
      const kpis = document.querySelectorAll('#kpiChips .chip.selected');
      this.state.inputs.kpiChips    = Array.from(kpis).map(c => c.textContent.trim());
    }
  },

  /* ─── Name Generation (Stage 1) ─── */
  generateNames() {
    const poss   = document.getElementById('s1Possibility')?.value || '';
    const domain = document.getElementById('s1Domain')?.value || '';
    const names  = PE_DATA.generateNames(poss, domain);

    const wrap   = document.getElementById('nameGenWrap');
    const chips  = document.getElementById('nameChips');
    const selEl  = document.getElementById('nameSelected');
    if (!wrap || !chips) return;

    wrap.style.display = 'block';
    chips.innerHTML = '';
    selEl.textContent = '';

    names.forEach(name => {
      const btn = document.createElement('button');
      btn.className = 'name-chip';
      btn.textContent = name;
      btn.addEventListener('click', () => {
        chips.querySelectorAll('.name-chip').forEach(c => c.classList.remove('picked'));
        btn.classList.add('picked');
        this.state.selectedPilotName = name;
        this.state.inputs.pilotName = name;
        selEl.textContent = `선택됨: ${name}`;
      });
      chips.appendChild(btn);
    });
  },

  /* ─── Story Generation (Stage 2) ─── */
  startStoryGeneration() {
    const loadEl   = document.getElementById('storyLoading');
    const contEl   = document.getElementById('storyPreviewContent');
    if (loadEl) loadEl.style.display = 'flex';
    if (contEl) contEl.style.display = 'none';

    setTimeout(() => {
      this.collectStageInputs(1);
      const story = PE_DATA.generateStory(this.state.inputs, this.state.storyFormat);
      this.state.generatedStory = story;
      if (loadEl) loadEl.style.display = 'none';
      this.showStoryPreview(this.state.storyFormat);
    }, 1600);
  },

  showStoryPreview(format) {
    const contEl  = document.getElementById('storyPreviewContent');
    const bodyEl  = document.getElementById('storyBody');
    const scoresEl= document.getElementById('storyScores');
    if (!contEl) return;

    // Re-generate with current format
    this.collectStageInputs(1);
    const story = PE_DATA.generateStory(this.state.inputs, format);
    this.state.generatedStory = story;

    const formatted = story.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>');
    if (bodyEl) bodyEl.innerHTML = `<p>${formatted}</p>`;

    // Scores
    const scores = PE_DATA.generateScores(this.state.inputs.possibility);
    if (scoresEl) {
      scoresEl.innerHTML = Object.entries(scores).map(([label, val]) =>
        `<div class="score-row">
          <span class="score-lbl">${label}</span>
          <div class="score-track"><div class="score-fill" id="sf_${label.replace(/\s/g,'')}" style="width:0%"></div></div>
          <span class="score-val" id="sv_${label.replace(/\s/g,'')}">${val}%</span>
        </div>`
      ).join('');

      setTimeout(() => {
        Object.entries(scores).forEach(([label, val], i) => {
          const k = label.replace(/\s/g, '');
          setTimeout(() => {
            const bar = document.getElementById(`sf_${k}`);
            if (bar) bar.style.width = `${val}%`;
          }, i * 140);
        });
      }, 200);
    }

    contEl.style.display = 'block';
  },

  /* ─── Save Draft to DB ─── */
  async saveDraftToDB() {
    const inp = this.state.inputs;
    const payload = {
      submitted_at:     new Date().toISOString(),
      possibility:      inp.possibility || '',
      timing:           inp.timing || '',
      link:             inp.link || '',
      domain:           inp.domain || '',
      linkedin:         inp.linkedin || '',
      sns:              inp.sns || '',
      pilot_name:       inp.pilotName || this.state.selectedPilotName || '',
      story_format:     inp.storyFormat || 'essay',
      generated_story:  inp.generatedStory || '',
      hypothesis:       inp.hypothesis || '',
      target_chips:     inp.targetChips || [],
      kpi_chips:        inp.kpiChips || [],
      duration:         inp.duration || '',
      pilot_format:     inp.format || '',
      status:           'pending'
    };
    try {
      await fetch('tables/pe_drafts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch(e) {
      console.warn('Draft save failed:', e);
    }
  },

  /* ─── Pilot Poster Generation (Stage 3) ─── */
  generatePilot() {    this.collectStageInputs(3);
    const poster = PE_DATA.generatePilotPoster({
      pilotName: this.state.inputs.pilotName || this.state.selectedPilotName,
      hypothesis: this.state.inputs.hypothesis,
      targetChips: this.state.inputs.targetChips,
      duration: this.state.inputs.duration,
      format: this.state.inputs.format
    });

    const preview = document.getElementById('pilotPosterPreview');
    const content = document.getElementById('pppContent');
    if (!preview || !content) return;

    content.innerHTML = `
      <span class="ppp-badge">${poster.badge}</span>
      <div class="ppp-title">${poster.title}</div>
      <div class="ppp-meta">
        <span>검증 가설: ${poster.hypothesis}</span>
        <span>참여 대상: ${poster.target}</span>
        <span>기간: ${poster.duration} · 형태: ${poster.format}</span>
      </div>
      <div class="ppp-cta">${poster.cta}</div>
    `;
    preview.style.display = 'block';
    this.showToast('파일럿 포스터 초안이 생성되었습니다.');
  },

  /* ─────────────────────────────────────────────
     PILOT DETAIL MODAL
  ───────────────────────────────────────────── */
  openPilotModal(pilot) {
    const content = document.getElementById('pilotModalContent');
    if (!content) return;

    const total = Object.values(pilot.reactions).reduce((a, b) => a + b, 0);
    content.innerHTML = `
      <div class="pilot-detail">
        <div class="pd-kicker">PILOT ARCHIVE — ${pilot.domain} · ${pilot.date}</div>
        <h2 class="pd-title">${pilot.title}</h2>
        <p class="pd-story">${pilot.story}</p>
        <div class="pd-reactions">
          ${Object.entries(pilot.reactions).map(([k, v]) =>
            `<div class="pdr"><div class="pdr-n">${v}</div><div class="pdr-l">${
              {interest:'관심',feedback:'피드백',collab:'협업',deal:'거래'}[k] || k
            }</div></div>`
          ).join('')}
          <div class="pdr"><div class="pdr-n">${total}</div><div class="pdr-l">전체</div></div>
        </div>
        ${pilot.outcome ? `<div class="pd-outcome">${pilot.outcome}</div>` : ''}
        <div style="display:flex;gap:1.5rem;align-items:center;flex-wrap:wrap;margin-top:1rem;">
          <button class="btn-text-cta" onclick="PE_App.closeModal('pilotModal');PE_App.openInputModal('')">
            나도 파일럿 설계하기 →
          </button>
          ${pilot.hypothesis ? `<span style="font-family:var(--font-mono);font-size:.68rem;color:var(--mid-gray);letter-spacing:.06em">가설: ${pilot.hypothesis}</span>` : ''}
        </div>
      </div>
    `;

    this.openModal('pilotModal');
    const closeBtn = document.getElementById('pilotModalClose');
    if (closeBtn) closeBtn.onclick = () => this.closeModal('pilotModal');
    const overlay = document.getElementById('pilotModal');
    if (overlay) overlay.onclick = e => { if (e.target === overlay) this.closeModal('pilotModal'); };
  },

  /* ─────────────────────────────────────────────
     STORY DETAIL MODAL
  ───────────────────────────────────────────── */
  openStoryModal(story) {
    const content = document.getElementById('storyModalContent');
    if (!content) return;

    const formatted = story.body.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>');
    content.innerHTML = `
      <div class="sd-kicker">${story.formatLabel} · ${story.date}</div>
      <h2 class="sd-title">${story.title}</h2>
      <div class="sd-body"><p>${formatted}</p></div>
      <div class="sd-footer">
        <span style="font-family:var(--font-mono);font-size:.7rem;color:var(--mid-gray);letter-spacing:.06em">${story.author}</span>
        ${story.outcome ? `<span style="font-family:var(--font-mono);font-size:.68rem;color:var(--dark-green);padding:.25em .7em;background:rgba(30,48,40,.08)">${story.outcome}</span>` : ''}
      </div>
    `;

    this.openModal('storyModal');
    const closeBtn = document.getElementById('storyModalClose');
    if (closeBtn) closeBtn.onclick = () => this.closeModal('storyModal');
    const overlay = document.getElementById('storyModal');
    if (overlay) overlay.onclick = e => { if (e.target === overlay) this.closeModal('storyModal'); };
  },

  /* ─────────────────────────────────────────────
     TOAST
  ───────────────────────────────────────────── */
  showToast(msg) {
    document.querySelectorAll('.pe-toast').forEach(t => t.remove());
    const toast = document.createElement('div');
    toast.className = 'pe-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    requestAnimationFrame(() => { toast.style.opacity = '1'; });
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
};
