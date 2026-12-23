/* ==========================================================================
   Dashboard interactions (fictional sample data preview)
   ========================================================================== */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  const dashSections = $$('.dash__body section[id]');
  if (dashSections.length) {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('view') || window.location.hash.slice(1);
    const activeView = dashSections.some(section => section.id === requested) ? requested : dashSections[0].id;
    dashSections.forEach(section => { section.hidden = section.id !== activeView; });
    $$('.sidebar__nav a[href*="?view="]').forEach(link => {
      const view = new URLSearchParams((link.getAttribute('href') || '').split('?')[1] || '').get('view');
      const active = view === activeView;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const activeSection = dashSections.find(section => section.id === activeView);
    const heading = activeSection?.querySelector('h2')?.textContent.trim();
    if (heading) {
      const topTitle = $('.dash-topbar h1');
      if (topTitle) topTitle.textContent = heading;
      const crumb = $('.dash-topbar .breadcrumb span');
      if (crumb) crumb.textContent = heading;
      const suffix = document.title.split('|')[1];
      if (suffix) document.title = heading + ' |' + suffix;
    }
    window.scrollTo(0, 0);
  }

  /* Medication checklist (syncs both Medications view & Overview card) */
  function syncMedicationStats() {
    const total = $$('.med-item').length;
    const done = $$('.med-item__checkbox.is-done').length;
    const remaining = Math.max(0, total - done);
    const label = $('#medProgress');
    if (label) label.textContent = done + ' of ' + total + ' taken';
    const topLabel = $('#medProgressTop');
    if (topLabel) topLabel.textContent = done + ' of ' + total;
    const remLabel = $('#medRemainingTop');
    if (remLabel) remLabel.textContent = remaining === 0 ? 'All completed today' : remaining + ' remaining';
  }

  $$('.med-item__checkbox').forEach(box => {
    box.setAttribute('role', 'checkbox');
    box.setAttribute('tabindex', '0');
    box.setAttribute('aria-checked', String(box.classList.contains('is-done')));
    const toggleBox = () => {
      box.classList.toggle('is-done');
      const isDone = box.classList.contains('is-done');
      box.setAttribute('aria-checked', String(isDone));
      box.closest('.med-item')?.classList.toggle('is-taken', isDone);
      syncMedicationStats();
      const total = $$('.med-item').length;
      const done = $$('.med-item__checkbox.is-done').length;
      if (done === total && total > 0) {
        window.showToast?.('Daily schedule checked off', 'All sample doses marked taken in this preview.', 'success');
      }
    };
    box.addEventListener('click', toggleBox);
    box.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleBox(); }
    });
  });

  /* Chart bar animation */
  const animateBars = () => {
    $$('.chart__bar[data-height], .revenue-bars span[data-height]').forEach(bar => {
      bar.style.height = bar.dataset.height + '%';
    });
  };
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { animateBars(); obs.disconnect(); } });
    }, { threshold: 0.1 });
    const chart = $('.chart, .revenue-bars');
    if (chart) obs.observe(chart);
  } else {
    animateBars();
  }

  /* Notification mark-as-read */
  $$('[data-mark-read]').forEach(btn => btn.addEventListener('click', () => {
    $$('.notif-item.is-unread').forEach(n => n.classList.remove('is-unread'));
    const badge = $('#notifBadge');
    if (badge) badge.style.display = 'none';
    $$('.sidebar__nav a[href*="notifications"] .nav-count').forEach(c => { c.textContent = '0'; });
    window.showToast?.('Notifications updated', 'Sample notifications marked as read in this preview.', 'success');
  }));

  /* Patient appointments: reschedule & cancel (local UI preview state) */
  $$('[data-reschedule]').forEach(btn => btn.addEventListener('click', () => {
    const row = btn.closest('tr');
    const doc = row?.querySelector('.person strong')?.textContent.trim();
    const svc = row?.querySelector('.person small')?.textContent.trim();
    const trigger = document.querySelector('[data-book]');
    if (trigger) {
      if (doc) trigger.dataset.doctor = doc;
      if (svc) trigger.dataset.book = svc;
      trigger.click();
    } else {
      window.showToast?.('Reschedule', 'Use the appointment request form to pick a new date.', 'info');
    }
  }));

  $$('[data-cancel-appt]').forEach(btn => btn.addEventListener('click', () => {
    const row = btn.closest('tr');
    const pill = row?.querySelector('.status');
    if (pill) {
      pill.className = 'status status--cancelled';
      pill.textContent = 'Cancelled (Preview)';
      window.showToast?.('Preview updated', 'Sample appointment marked cancelled locally. Call clinic to cancel real visits.', 'info');
    }
  }));

  /* Sample report preview modal & text download */
  function ensureReportModal() {
    let modal = $('#reportPreviewModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'reportPreviewModal';
    modal.className = 'modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'reportPreviewTitle');
    modal.innerHTML = `
      <div class="modal__backdrop"></div>
      <div class="modal__dialog">
        <div class="modal__head">
          <div><span class="eyebrow">Sample Report Preview</span><h3 class="modal__title" id="reportPreviewTitle">Diagnostic Summary</h3></div>
          <button type="button" class="modal__close" aria-label="Close"><svg class="ico"><use href="#i-close"/></svg></button>
        </div>
        <div class="modal__body">
          <dl class="form-summary-list" id="reportPreviewMeta"></dl>
          <p class="small text-muted mb-5" id="reportPreviewNote">Fictional sample diagnostic summary shown for portal layout demonstration only.</p>
          <div class="form-status-panel__actions">
            <button type="button" class="btn btn--primary btn--sm" id="reportDownloadBtn">Download Summary (.txt) <svg class="ico ico--sm"><use href="#i-download"/></svg></button>
            <button type="button" class="btn btn--outline btn--sm" id="reportCloseBtn">Close</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    const close = () => { modal.classList.remove('is-open'); document.body.classList.remove('no-scroll'); };
    $('.modal__backdrop', modal).addEventListener('click', close);
    $('.modal__close', modal).addEventListener('click', close);
    $('#reportCloseBtn', modal).addEventListener('click', close);
    return modal;
  }

  function downloadSampleText(filename, content) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function getReportDetails(btn) {
    const card = btn.closest('.report-card');
    if (card) {
      return {
        title: $('h5', card)?.textContent.trim() || 'Diagnostic Report',
        meta: $('.report-card__meta', card)?.textContent.trim() || '',
        status: $('.report-card__status', card)?.textContent.trim() || ''
      };
    }
    const row = btn.closest('tr');
    if (row) {
      const cells = $$('td', row).map(c => c.textContent.trim());
      return {
        title: cells[0] || 'Diagnostic Summary',
        meta: (cells[1] || '') + ' · ' + (cells[2] || ''),
        status: cells[4] || cells[3] || 'Sample record'
      };
    }
    return { title: 'Sample Cardiac Report', meta: 'Cardia Diagnostics', status: 'Sample preview' };
  }

  $$('[data-view-report]').forEach(btn => btn.addEventListener('click', () => {
    const info = getReportDetails(btn);
    const modal = ensureReportModal();
    $('#reportPreviewTitle', modal).textContent = info.title;
    const dl = $('#reportPreviewMeta', modal);
    dl.innerHTML = '';
    [['Report', info.title], ['Details', info.meta], ['Summary Finding', info.status], ['Data Notice', 'Fictional sample data']].forEach(([k, v]) => {
      const wrap = document.createElement('div');
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      wrap.appendChild(dt); wrap.appendChild(dd); dl.appendChild(wrap);
    });
    $('#reportDownloadBtn', modal).onclick = () => {
      downloadSampleText(info.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-sample.txt',
        `Cardia Heart & Vascular Clinic — Sample Report Summary\nReport: ${info.title}\nDetails: ${info.meta}\nSummary: ${info.status}\nNotice: Fictional sample data for demonstration only.\n`);
      window.showToast?.('Sample summary downloaded', info.title + ' saved as a text summary.', 'success');
    };
    modal.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }));

  $$('[data-download]').forEach(btn => btn.addEventListener('click', () => {
    const info = getReportDetails(btn);
    downloadSampleText(info.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-sample.txt',
      `Cardia Heart & Vascular Clinic — Sample Report Summary\nReport: ${info.title}\nDetails: ${info.meta}\nSummary: ${info.status}\nNotice: Fictional sample data for demonstration only.\n`);
    window.showToast?.('Sample summary downloaded', info.title + ' saved as a text summary.', 'success');
  }));

  /* Admin: status toggle */
  $$('[data-toggle-status]').forEach(btn => btn.addEventListener('click', () => {
    const pill = btn.closest('tr')?.querySelector('.status');
    if (!pill) return;
    const confirmed = pill.classList.contains('status--confirmed');
    pill.classList.toggle('status--confirmed', !confirmed);
    pill.classList.toggle('status--pending', confirmed);
    pill.textContent = confirmed ? 'Pending' : 'Confirmed';
    window.showToast?.('Preview status updated', 'Sample appointment toggled locally.', 'success');
  }));

  /* Admin: Export CSV from visible table */
  $$('[data-export-csv]').forEach(btn => btn.addEventListener('click', () => {
    const table = $(btn.dataset.exportCsv);
    if (!table) return;
    const rows = $$('tr', table).filter(r => r.style.display !== 'none');
    const csv = rows.map(r => $$('th, td', r).slice(0, -1).map(c => '"' + c.textContent.replace(/\s+/g, ' ').trim().replace(/"/g, '""') + '"').join(',')).join('\n');
    downloadSampleText('cardia-patients-sample.csv', csv);
    window.showToast?.('CSV exported', 'Sample patient directory downloaded as CSV.', 'success');
  }));

  /* Search filter for tables */
  $$('[data-table-search]').forEach(input => input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    const table = $(input.dataset.tableSearch);
    if (!table) return;
    $$('tbody tr', table).forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  }));

  /* Patient photo preview upload */
  const avatarInput = $('#avatarUploadInput');
  const avatarImg = $('#profileAvatarImg');
  if (avatarInput && avatarImg) {
    avatarInput.addEventListener('change', () => {
      const file = avatarInput.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        window.showToast?.('Invalid file', 'Please select an image file.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          avatarImg.src = reader.result;
          window.showToast?.('Photo preview updated', 'Displayed locally in this browser session only.', 'info');
        }
      };
      reader.readAsDataURL(file);
    });
  }

  /* Profile save */
  $('#profileForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (window.validateForm?.(e.target)) {
      window.showToast?.('Validated locally', 'Changes validated in preview. Backend saving requires a connected account server.', 'info');
    }
  });
})();
