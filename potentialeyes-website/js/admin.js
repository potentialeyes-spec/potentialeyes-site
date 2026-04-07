/* ═══════════════════════════════════════════════════
   potential.eyes — admin.js  (v1)
   Storyteller Admin: drafts, stories, pilots, members
   Uses REST Table API: tables/pe_drafts, pe_stories,
                        pe_pilots, pe_members
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => AdminApp.init());

const AdminApp = {

  /* ─── STATE ─── */
  state: {
    activeTab: 'drafts',
    draftFilter: 'all',
    memberFilter: 'all',
    editingStoryId: null,
    editingDraftId: null
  },

  /* ─── API helpers ─── */
  async api(method, path, body) {
    const opts = {
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch(path, opts);
    if (res.status === 204) return null;
    return res.json();
  },

  /* ─────────────────────────────────────────────
     INIT
  ───────────────────────────────────────────── */
  init() {
    this.initSidebar();
    this.initPreviewBtn();
    this.loadDrafts();
    this.initStoryEditor();
    this.initDraftReview();
  },

  /* ─────────────────────────────────────────────
     SIDEBAR TABS
  ───────────────────────────────────────────── */
  initSidebar() {
    document.querySelectorAll('.anav-item[data-tab]').forEach(item => {
      item.addEventListener('click', e => {
        e.preventDefault();
        const tab = item.dataset.tab;
        this.switchTab(tab);
      });
    });
  },

  switchTab(tab) {
    this.state.activeTab = tab;

    // Update nav
    document.querySelectorAll('.anav-item[data-tab]').forEach(item => {
      item.classList.toggle('anav-item--active', item.dataset.tab === tab);
    });

    // Show/hide tabs
    document.querySelectorAll('.admin-tab').forEach(el => {
      el.style.display = el.id === `tab-${tab}` ? 'block' : 'none';
    });

    // Load data
    if (tab === 'drafts')  this.loadDrafts();
    if (tab === 'stories') this.loadStories();
    if (tab === 'pilots')  this.loadPilots();
    if (tab === 'members') this.loadMembers();
  },

  /* ─────────────────────────────────────────────
     PREVIEW BTN
  ───────────────────────────────────────────── */
  initPreviewBtn() {
    const btn = document.getElementById('previewBtn');
    if (btn) btn.addEventListener('click', () => window.open('index.html', '_blank'));
  },

  /* ─────────────────────────────────────────────
     DRAFTS TAB
  ───────────────────────────────────────────── */
  async loadDrafts(filter = this.state.draftFilter) {
    const tbody = document.getElementById('draftsBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="6">불러오는 중…</td></tr>';

    try {
      const res = await this.api('GET', 'tables/pe_drafts?limit=100&sort=submitted_at');
      const rows = res.data || [];
      const filtered = filter === 'all' ? rows : rows.filter(r => r.status === filter);

      if (filtered.length === 0) {
        tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="6">초안이 없습니다.</td></tr>';
        return;
      }

      tbody.innerHTML = filtered.map(d => {
        const date = d.submitted_at ? new Date(d.submitted_at).toLocaleDateString('ko-KR') : (d.created_at ? new Date(d.created_at).toLocaleDateString('ko-KR') : '—');
        const excerpt = (d.possibility || '').slice(0, 40) + ((d.possibility || '').length > 40 ? '…' : '');
        const contact = [d.linkedin, d.sns].filter(Boolean).join(' / ') || '—';
        const statusClass = {
          pending:   'status-badge--warn',
          in_review: 'status-badge--info',
          published: 'status-badge--ok',
          rejected:  'status-badge--err'
        }[d.status] || 'status-badge--warn';
        const statusLabel = {
          pending: '검토 대기', in_review: '검토 중',
          published: '게재 완료', rejected: '반려'
        }[d.status] || d.status || '검토 대기';

        return `<tr>
          <td>${date}</td>
          <td><span class="domain-badge">${d.domain || '—'}</span></td>
          <td class="draft-excerpt">${excerpt || '(내용 없음)'}</td>
          <td class="draft-contact">${contact}</td>
          <td><span class="status-badge ${statusClass}">${statusLabel}</span></td>
          <td>
            <button class="adm-action-btn" onclick="AdminApp.openDraftReview('${d.id}')">검토 →</button>
          </td>
        </tr>`;
      }).join('');
    } catch(e) {
      tbody.innerHTML = `<tr class="admin-loading-row"><td colspan="6">오류: ${e.message}</td></tr>`;
    }

    // Filter bar
    document.querySelectorAll('#tab-drafts .adm-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#tab-drafts .adm-filter').forEach(b => b.classList.remove('adm-filter--active'));
        btn.classList.add('adm-filter--active');
        this.state.draftFilter = btn.dataset.filter;
        this.loadDrafts(this.state.draftFilter);
      });
    });
  },

  /* ─── Draft Review Modal ─── */
  initDraftReview() {
    const closeBtn = document.getElementById('draftReviewClose');
    const overlay  = document.getElementById('draftReviewModal');
    if (closeBtn) closeBtn.addEventListener('click', () => this.closeModal('draftReviewModal'));
    if (overlay)  overlay.addEventListener('click', e => { if (e.target === overlay) this.closeModal('draftReviewModal'); });
  },

  async openDraftReview(draftId) {
    const modal = document.getElementById('draftReviewModal');
    const titleEl = document.getElementById('drTitle');
    const content = document.getElementById('drContent');
    if (!modal || !content) return;

    this.state.editingDraftId = draftId;
    content.innerHTML = '<div class="admin-loading-row">불러오는 중…</div>';
    this.openModal('draftReviewModal');

    try {
      const d = await this.api('GET', `tables/pe_drafts/${draftId}`);
      if (titleEl) titleEl.textContent = (d.pilot_name || '고객 초안 검토');

      const date = d.submitted_at ? new Date(d.submitted_at).toLocaleDateString('ko-KR') : (d.created_at ? new Date(d.created_at).toLocaleDateString('ko-KR') : '—');

      content.innerHTML = `
        <div class="dr-info-grid">
          <div class="dr-info-item">
            <div class="dr-info-label">제출일</div>
            <div class="dr-info-val">${date}</div>
          </div>
          <div class="dr-info-item">
            <div class="dr-info-label">도메인</div>
            <div class="dr-info-val"><span class="domain-badge">${d.domain || '—'}</span></div>
          </div>
          <div class="dr-info-item">
            <div class="dr-info-label">상태 변경</div>
            <div class="dr-info-val">
              <select class="mform-input mform-select" id="drStatusSelect" style="width:auto;font-size:.8rem">
                <option value="pending"   ${d.status==='pending'   ? 'selected':''}>검토 대기</option>
                <option value="in_review" ${d.status==='in_review' ? 'selected':''}>검토 중</option>
                <option value="published" ${d.status==='published' ? 'selected':''}>게재 완료</option>
                <option value="rejected"  ${d.status==='rejected'  ? 'selected':''}>반려</option>
              </select>
              <button class="adm-action-btn" style="margin-left:.5rem" onclick="AdminApp.updateDraftStatus('${d.id}')">저장</button>
            </div>
          </div>
        </div>

        <div class="dr-section">
          <div class="dr-section-title">◈ 가능성 확신</div>
          <div class="dr-section-body">${(d.possibility || '').replace(/\n/g,'<br>') || '—'}</div>
        </div>

        <div class="dr-section">
          <div class="dr-section-title">◈ 타이밍 근거</div>
          <div class="dr-section-body">${d.timing || '—'}</div>
        </div>

        ${d.link ? `<div class="dr-section">
          <div class="dr-section-title">◈ 근거 자료 링크</div>
          <div class="dr-section-body"><a href="${d.link}" target="_blank" rel="noopener">${d.link}</a></div>
        </div>` : ''}

        ${(d.linkedin || d.sns) ? `<div class="dr-section">
          <div class="dr-section-title">◈ SNS 프로필</div>
          <div class="dr-section-body">
            ${d.linkedin ? `LinkedIn: <a href="${d.linkedin}" target="_blank" rel="noopener">${d.linkedin}</a><br>` : ''}
            ${d.sns ? `Instagram/SNS: <a href="${d.sns}" target="_blank" rel="noopener">${d.sns}</a>` : ''}
          </div>
        </div>` : ''}

        ${d.pilot_name ? `<div class="dr-section">
          <div class="dr-section-title">◈ 선택된 가능성 이름</div>
          <div class="dr-section-body"><strong>${d.pilot_name}</strong></div>
        </div>` : ''}

        ${d.generated_story ? `<div class="dr-section">
          <div class="dr-section-title">◈ 고객 생성 스토리 초안 (${d.story_format || '—'})</div>
          <div class="dr-section-body story-draft-preview">${(d.generated_story || '').replace(/\n/g,'<br>')}</div>
        </div>` : ''}

        ${d.hypothesis ? `<div class="dr-section">
          <div class="dr-section-title">◈ 파일럿 가설</div>
          <div class="dr-section-body">${d.hypothesis}</div>
        </div>` : ''}
      `;

      // "이 초안으로 스토리 작성" 버튼
      const toStoryBtn = document.getElementById('drToStoryBtn');
      if (toStoryBtn) {
        toStoryBtn.onclick = () => {
          this.closeModal('draftReviewModal');
          this.switchTab('stories');
          this.openNewStoryFromDraft(d);
        };
      }

    } catch(e) {
      content.innerHTML = `<div class="admin-loading-row">오류: ${e.message}</div>`;
    }
  },

  async updateDraftStatus(draftId) {
    const sel = document.getElementById('drStatusSelect');
    if (!sel) return;
    const status = sel.value;
    try {
      await this.api('PATCH', `tables/pe_drafts/${draftId}`, { status });
      this.showToast('상태가 업데이트됐습니다.');
      this.loadDrafts();
    } catch(e) {
      this.showToast('오류: ' + e.message);
    }
  },

  /* ─────────────────────────────────────────────
     STORIES TAB
  ───────────────────────────────────────────── */
  async loadStories() {
    const list = document.getElementById('storyList');
    if (!list) return;
    list.innerHTML = '<div class="admin-loading-row">스토리를 불러오는 중…</div>';

    try {
      const res = await this.api('GET', 'tables/pe_stories?limit=100&sort=publish_date');
      const rows = res.data || [];

      if (rows.length === 0) {
        list.innerHTML = '<div class="admin-loading-row">게재된 스토리가 없습니다. 새 스토리를 작성하세요.</div>';
      } else {
        list.innerHTML = rows.map(s => `
          <div class="admin-story-card">
            <div class="asc-meta">
              <span class="fmt-badge fmt-badge--${s.format}">${{essay:'에세이',article:'아티클',sns:'SNS'}[s.format] || s.format}</span>
              <span class="asc-status ${s.status==='published'?'status-badge--ok':'status-badge--warn'}">${s.status==='published'?'게재':'초안'}</span>
              <span class="asc-date">${s.publish_date ? new Date(s.publish_date).toLocaleDateString('ko-KR') : (s.created_at ? new Date(s.created_at).toLocaleDateString('ko-KR') : '—')}</span>
            </div>
            <div class="asc-title">${s.title || '(제목 없음)'}</div>
            <div class="asc-author">${s.author || ''}</div>
            <div class="asc-actions">
              <button class="adm-action-btn" onclick="AdminApp.openStoryEditor('${s.id}')">수정</button>
              <button class="adm-action-btn adm-action-btn--del" onclick="AdminApp.deleteStory('${s.id}')">삭제</button>
            </div>
          </div>
        `).join('');
      }
    } catch(e) {
      list.innerHTML = `<div class="admin-loading-row">오류: ${e.message}</div>`;
    }

    const newBtn = document.getElementById('newStoryBtn');
    if (newBtn) newBtn.onclick = () => this.openStoryEditor(null);
  },

  openNewStoryFromDraft(draft) {
    const d = draft;
    this.state.editingStoryId = null;
    this.state.editingDraftId = d.id;

    const titleEl = document.getElementById('sedTitle');
    if (titleEl) titleEl.textContent = '초안으로 스토리 작성';

    document.getElementById('sedId').value = '';
    document.getElementById('sedStoryTitle').value = d.pilot_name || '';
    document.getElementById('sedExcerpt').value = '';
    document.getElementById('sedBody').value = d.generated_story || '';
    document.getElementById('sedFormat').value = d.story_format || 'essay';
    document.getElementById('sedAuthor').value = '';
    document.getElementById('sedOutcome').value = '';
    document.getElementById('sedPilotRef').value = '';
    document.getElementById('sedStatus').value = 'draft';
    document.getElementById('sedSaveStatus').textContent = '';

    this.openModal('storyEditorModal');
  },

  async openStoryEditor(storyId) {
    this.state.editingStoryId = storyId;
    const titleEl = document.getElementById('sedTitle');
    if (titleEl) titleEl.textContent = storyId ? '스토리 수정' : '새 스토리 작성';

    document.getElementById('sedId').value = storyId || '';
    document.getElementById('sedSaveStatus').textContent = '';

    if (storyId) {
      try {
        const s = await this.api('GET', `tables/pe_stories/${storyId}`);
        document.getElementById('sedStoryTitle').value = s.title || '';
        document.getElementById('sedFormat').value = s.format || 'essay';
        document.getElementById('sedExcerpt').value = s.excerpt || '';
        document.getElementById('sedBody').value = s.body || '';
        document.getElementById('sedAuthor').value = s.author || '';
        document.getElementById('sedOutcome').value = s.outcome || '';
        document.getElementById('sedPilotRef').value = s.pilot_ref || '';
        document.getElementById('sedStatus').value = s.status || 'draft';
      } catch(e) {
        this.showToast('스토리 로드 실패: ' + e.message);
        return;
      }
    } else {
      ['sedStoryTitle','sedExcerpt','sedBody','sedAuthor','sedOutcome','sedPilotRef'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      document.getElementById('sedFormat').value = 'essay';
      document.getElementById('sedStatus').value = 'draft';
    }

    this.openModal('storyEditorModal');
  },

  initStoryEditor() {
    const closeBtn   = document.getElementById('storyEditorClose');
    const cancelBtn  = document.getElementById('sedCancelBtn');
    const saveBtn    = document.getElementById('sedSaveBtn');
    const overlay    = document.getElementById('storyEditorModal');

    if (closeBtn)  closeBtn.addEventListener('click', () => this.closeModal('storyEditorModal'));
    if (cancelBtn) cancelBtn.addEventListener('click', () => this.closeModal('storyEditorModal'));
    if (overlay)   overlay.addEventListener('click', e => { if (e.target === overlay) this.closeModal('storyEditorModal'); });
    if (saveBtn)   saveBtn.addEventListener('click', () => this.saveStory());
  },

  async saveStory() {
    const id      = document.getElementById('sedId').value;
    const title   = document.getElementById('sedStoryTitle').value.trim();
    const format  = document.getElementById('sedFormat').value;
    const excerpt = document.getElementById('sedExcerpt').value.trim();
    const body    = document.getElementById('sedBody').value.trim();
    const author  = document.getElementById('sedAuthor').value.trim();
    const outcome = document.getElementById('sedOutcome').value.trim();
    const pilotRef= document.getElementById('sedPilotRef').value.trim();
    const status  = document.getElementById('sedStatus').value;
    const statusEl= document.getElementById('sedSaveStatus');

    if (!title || !body) {
      statusEl.textContent = '제목과 본문을 입력해주세요.';
      statusEl.style.color = 'var(--rust)';
      return;
    }

    const payload = {
      title, format, excerpt, body, author, outcome,
      pilot_ref: pilotRef, status,
      publish_date: status === 'published' ? new Date().toISOString() : null,
      draft_id: this.state.editingDraftId || ''
    };

    statusEl.textContent = '저장 중…';
    statusEl.style.color = 'var(--mid-gray)';

    try {
      if (id) {
        await this.api('PUT', `tables/pe_stories/${id}`, payload);
      } else {
        await this.api('POST', 'tables/pe_stories', payload);
      }

      // If from draft, update draft status to published
      if (this.state.editingDraftId && status === 'published') {
        await this.api('PATCH', `tables/pe_drafts/${this.state.editingDraftId}`, { status: 'published' });
      }

      statusEl.textContent = '✓ 저장 완료';
      statusEl.style.color = 'var(--dark-green)';
      this.showToast(status === 'published' ? '스토리가 게재됐습니다 ◎' : '초안이 저장됐습니다.');

      setTimeout(() => {
        this.closeModal('storyEditorModal');
        this.loadStories();
        this.state.editingDraftId = null;
      }, 800);

    } catch(e) {
      statusEl.textContent = '오류: ' + e.message;
      statusEl.style.color = 'var(--rust)';
    }
  },

  async deleteStory(storyId) {
    if (!confirm('이 스토리를 삭제하시겠습니까?')) return;
    try {
      await this.api('DELETE', `tables/pe_stories/${storyId}`);
      this.showToast('스토리가 삭제됐습니다.');
      this.loadStories();
    } catch(e) {
      this.showToast('삭제 실패: ' + e.message);
    }
  },

  /* ─────────────────────────────────────────────
     PILOTS TAB
  ───────────────────────────────────────────── */
  async loadPilots() {
    const tbody = document.getElementById('pilotsBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="6">불러오는 중…</td></tr>';

    try {
      const res = await this.api('GET', 'tables/pe_pilots?limit=100');
      const rows = res.data || [];

      if (rows.length === 0) {
        tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="6">등록된 파일럿이 없습니다.</td></tr>';
        return;
      }

      tbody.innerHTML = rows.map(p => {
        const date = p.date || (p.created_at ? new Date(p.created_at).toLocaleDateString('ko-KR') : '—');
        const reacts = (() => {
          try { const r = JSON.parse(p.reactions || '{}'); return Object.values(r).reduce((a,b)=>a+b,0); } catch { return 0; }
        })();
        const statusClass = {ACTIVE:'status-badge--info', VERIFIED:'status-badge--ok', CLOSED:'', PENDING:'status-badge--warn'}[p.status] || '';
        return `<tr>
          <td>${date}</td>
          <td>${p.title || '—'}</td>
          <td><span class="domain-badge">${p.domain || '—'}</span></td>
          <td><span class="status-badge ${statusClass}">${p.status || 'PENDING'}</span></td>
          <td>${reacts > 0 ? reacts + '건' : '—'}</td>
          <td>
            <button class="adm-action-btn" onclick="AdminApp.openPilotEditor('${p.id}')">수정</button>
            <button class="adm-action-btn adm-action-btn--del" onclick="AdminApp.deletePilot('${p.id}')">삭제</button>
          </td>
        </tr>`;
      }).join('');
    } catch(e) {
      tbody.innerHTML = `<tr class="admin-loading-row"><td colspan="6">오류: ${e.message}</td></tr>`;
    }

    const newBtn = document.getElementById('newPilotBtn');
    if (newBtn) newBtn.onclick = () => this.openPilotEditor(null);
  },

  async openPilotEditor(pilotId) {
    // Reuse story editor modal structure for simplicity;
    // open a dedicated simple prompt editor
    const title = prompt('파일럿 제목:');
    if (!title) return;
    const domain = prompt('도메인 (tech/social/creative/business/edu/health):', 'business');
    const status = prompt('상태 (ACTIVE/VERIFIED/CLOSED/PENDING):', 'ACTIVE');

    const payload = { title, domain_key: domain, domain: domain, status: status || 'ACTIVE' };

    try {
      if (pilotId) {
        await this.api('PATCH', `tables/pe_pilots/${pilotId}`, payload);
        this.showToast('파일럿이 수정됐습니다.');
      } else {
        await this.api('POST', 'tables/pe_pilots', payload);
        this.showToast('파일럿이 등록됐습니다.');
      }
      this.loadPilots();
    } catch(e) {
      this.showToast('저장 실패: ' + e.message);
    }
  },

  async deletePilot(pilotId) {
    if (!confirm('이 파일럿을 삭제하시겠습니까?')) return;
    try {
      await this.api('DELETE', `tables/pe_pilots/${pilotId}`);
      this.showToast('파일럿이 삭제됐습니다.');
      this.loadPilots();
    } catch(e) {
      this.showToast('삭제 실패: ' + e.message);
    }
  },

  /* ─────────────────────────────────────────────
     MEMBERS TAB
  ───────────────────────────────────────────── */
  async loadMembers(filter = this.state.memberFilter) {
    const tbody = document.getElementById('membersBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="7">불러오는 중…</td></tr>';

    try {
      const res = await this.api('GET', 'tables/pe_members?limit=100&sort=applied_at');
      const rows = res.data || [];
      const filtered = filter === 'all' ? rows : rows.filter(r => r.status === filter);

      if (filtered.length === 0) {
        tbody.innerHTML = '<tr class="admin-loading-row"><td colspan="7">신청 내역이 없습니다.</td></tr>';
        return;
      }

      tbody.innerHTML = filtered.map(m => {
        const date = m.applied_at ? new Date(m.applied_at).toLocaleDateString('ko-KR') : (m.created_at ? new Date(m.created_at).toLocaleDateString('ko-KR') : '—');
        const planLabel = { basic:'Basic', pro:'Pro', founding:'Founding' }[m.plan] || m.plan || '—';
        const statusClass = { pending:'status-badge--warn', approved:'status-badge--ok', rejected:'status-badge--err' }[m.status] || 'status-badge--warn';
        const statusLabel = { pending:'승인 대기', approved:'승인 완료', rejected:'반려' }[m.status] || m.status || '승인 대기';

        return `<tr>
          <td>${date}</td>
          <td>${m.name || '—'}</td>
          <td>${m.email || '—'}</td>
          <td>${m.role || '—'}</td>
          <td>${planLabel}</td>
          <td><span class="status-badge ${statusClass}">${statusLabel}</span></td>
          <td>
            ${m.status !== 'approved' ? `<button class="adm-action-btn adm-action-btn--ok" onclick="AdminApp.approvesMember('${m.id}', 'approved')">승인</button>` : ''}
            ${m.status !== 'rejected' ? `<button class="adm-action-btn adm-action-btn--del" onclick="AdminApp.approvesMember('${m.id}', 'rejected')">반려</button>` : ''}
            <button class="adm-action-btn" onclick="AdminApp.viewMember('${m.id}')">상세</button>
          </td>
        </tr>`;
      }).join('');
    } catch(e) {
      tbody.innerHTML = `<tr class="admin-loading-row"><td colspan="7">오류: ${e.message}</td></tr>`;
    }

    document.querySelectorAll('#tab-members .adm-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#tab-members .adm-filter').forEach(b => b.classList.remove('adm-filter--active'));
        btn.classList.add('adm-filter--active');
        this.state.memberFilter = btn.dataset.filter;
        this.loadMembers(this.state.memberFilter);
      });
    });
  },

  async approvesMember(memberId, newStatus) {
    const msg = newStatus === 'approved' ? '이 신청을 승인하시겠습니까?' : '이 신청을 반려하시겠습니까?';
    if (!confirm(msg)) return;
    try {
      const payload = { status: newStatus };
      if (newStatus === 'approved') payload.approved_at = new Date().toISOString();
      await this.api('PATCH', `tables/pe_members/${memberId}`, payload);
      this.showToast(newStatus === 'approved' ? '승인 완료됐습니다.' : '반려 처리됐습니다.');
      this.loadMembers();
    } catch(e) {
      this.showToast('처리 실패: ' + e.message);
    }
  },

  async viewMember(memberId) {
    try {
      const m = await this.api('GET', `tables/pe_members/${memberId}`);
      const info = [
        `이름: ${m.name || '—'}`,
        `이메일: ${m.email || '—'}`,
        `역할: ${m.role || '—'}`,
        `플랜: ${ {basic:'Basic', pro:'Pro', founding:'Founding'}[m.plan] || m.plan || '—' }`,
        `LinkedIn: ${m.linkedin || '—'}`,
        `SNS: ${m.sns || '—'}`,
        `연락처: ${m.contact || '—'}`,
        `신청 동기:\n${m.motivation || '—'}`,
        `원하는 활동: ${(m.activity_types || []).join(', ') || '—'}`
      ].join('\n\n');
      alert(info);
    } catch(e) {
      this.showToast('로드 실패: ' + e.message);
    }
  },

  /* ─────────────────────────────────────────────
     MODAL HELPERS
  ───────────────────────────────────────────── */
  openModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
  },
  closeModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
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
