async function renderDripSystem() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
    <section class="drip-hero">
      <div>
        <div class="eyebrow"><span class="pulse-dot"></span> Drip / Paperclip control plane</div>
        <h1>Drip Agency System</h1>
        <p>Én skjerm for å se om Paperclip, Drip appen, agentene, issues, approvals og Owner-Proxy-løkken er friske nok til å jobbe videre.</p>
        <div class="hero-actions">
          <button class="btn btn-primary btn-lg" onclick="refreshDripSystem()">↻ Refresh status</button>
          <button class="btn btn-lg" onclick="window.open('http://127.0.0.1:3100/companies/df948710-2ff9-4d1f-821f-f59550cb4fcf','_blank')">📎 Open Paperclip</button>
          <button class="btn btn-lg" onclick="window.open('http://127.0.0.1:3001','_blank')">💧 Open Drip app</button>
        </div>
      </div>
      <div class="drip-principle-card">
        <div class="panel-label">Operating rule</div>
        <div class="panel-title">Hermes = Owner Proxy</div>
        <p>Paperclip agents execute. Hermes/8080 keeps visibility, gates, routing and evidence. No publishing, spend, pricing or customer promises without explicit approval.</p>
      </div>
    </section>

    <div id="dripStatusMount" class="drip-status-mount">
      ${renderDripLoading()}
    </div>

    <div class="start-section-title">Operating lanes</div>
    <div class="grid grid-3 drip-lane-grid">
      ${dripLane('👑', 'CEO / Owner Proxy', 'Prioritization, P&L logic, blockers, approvals, and final quality accountability.', [
        ['Daily control report', 'Lag en kort Drip Owner-Proxy control report: status, blockers, neste 3 handlinger, og hva som ikke skal gjøres uten godkjenning.'],
        ['Prioritize revenue', 'Prioriter de neste Drip-oppgavene etter revenue impact, risiko og verifikasjonskost.'],
      ])}
      ${dripLane('📈', 'GrowthLead', 'ICP, offers, acquisition, positioning, experiments, channel-specific campaign strategy.', [
        ['Growth plan', 'Lag en Drip growth plan for norske SMBs med ICP, offer, kanalvalg, eksperimenter og målepunkt.'],
        ['Campaign brief', 'Lag en kanaltilpasset kampanjebrief for Drip med kvalitetssjekk og claims-sikkerhet.'],
      ])}
      ${dripLane('✍️', 'Copywriter', 'Customer-specific content, hooks, posts, landing copy, and natural Norwegian adaptation.', [
        ['Post batch', 'Lag et forslag til en Drip content batch med variasjon per kanal og tydelig kundeantakelser.'],
        ['Landing copy', 'Lag landing page copy for Drip uten generisk AI-fyll, med tydelig verdi og proof gaps.'],
      ])}
      ${dripLane('🛡️', 'QAReviewer', 'Strict customer-facing QA: claims, tone, B2B/B2C fit, source support, no hallucinations.', [
        ['QA rubric', 'Kjør en streng Drip QA-rubric på en leveranse: kunde-spesifikk, kanal-fit, claims, tone, språk og risiko.'],
        ['Risk checklist', 'Lag en kort QA risk checklist for publisering/customer-facing Drip output.'],
      ])}
      ${dripLane('🧑‍💻', 'CTO', 'Pipeline, integrations, app quality, tests, approval gates, publishing safety and observability.', [
        ['Tech health', 'Lag en teknisk health plan for Drip/Paperclip: app, backend, agents, approvals, tests og watchdogs.'],
        ['Implementation task', 'Lag en konkret implementation task for Drip med filer, tester, risiko og accept criteria.'],
      ])}
      ${dripLane('🔁', 'Control loops', 'Watchdogs, daily reports, market/currentness scan, stale blocker cleanup, evidence logging.', [
        ['Watchdog plan', 'Verifiser Drip/Paperclip watchdog-oppsettet og foreslå manglende alerts/control reports.'],
        ['Cleanup blockers', 'Lag en trygg plan for å rydde stale Drip/Paperclip blockers uten å trigge agents unødvendig.'],
      ])}
    </div>

    <div class="card rule-card">
      <div>
        <div class="card-title">Drip rule of thumb</div>
        <p class="text-muted text-sm">Use denne siden for status og kontroll. Use Paperclip 3100 for agent/issue work. Use Drip app 3001 for product/customer flows. Use drip-profilen for lang operasjonell Drip-jobbing.</p>
      </div>
      <button class="btn btn-primary" onclick="quickAskDrip('Hva er riktig neste Drip/Paperclip-handling basert på systemstatus? Svar kort, konkret og med blockers først.')">Ask Owner Proxy</button>
    </div>
  `;
  await refreshDripSystem();
}

function renderDripLoading() {
  return `<div class="card"><div class="loading"><div class="loading-spinner"></div><span>Loading Drip/Paperclip status...</span></div></div>`;
}

function statusBadge(status) {
  const s = String(status || 'unknown').toLowerCase();
  const cls = ['ok','healthy','online','active','ready','pass','succeeded'].includes(s) ? 'badge-success' : ['warn','warning','yellow','degraded','blocked'].includes(s) ? 'badge-warning' : ['error','fail','failed','offline','down'].includes(s) ? 'badge-danger' : 'badge-info';
  return `<span class="badge ${cls}">${escapeHtml(status || 'unknown')}</span>`;
}

async function refreshDripSystem() {
  const mount = document.getElementById('dripStatusMount');
  if (!mount) return;
  mount.innerHTML = renderDripLoading();
  try {
    const data = await api.getDripStatus();
    mount.innerHTML = renderDripStatus(data);
  } catch (err) {
    mount.innerHTML = `<div class="card"><div class="empty-state"><div class="empty-state-icon">⚠</div><div class="empty-state-title">Could not load Drip status</div><div class="empty-state-desc">${escapeHtml(err.message)}</div><button class="btn btn-primary mt-3" onclick="refreshDripSystem()">Retry</button></div></div>`;
  }
}

function renderDripStatus(data) {
  const paperclip = data.paperclip || {};
  const dripApp = data.drip_app || {};
  const backend = data.drip_backend || {};
  const dashboard = paperclip.dashboard || {};
  const agents = paperclip.agents || [];
  const issues = paperclip.issues || [];
  const approvals = paperclip.approvals || [];
  const pendingApprovals = approvals.filter(a => ['pending','requested','open'].includes(String(a.status || '').toLowerCase()));
  const liveRuns = paperclip.live_runs || [];
  const heartbeats = paperclip.heartbeat_runs || [];

  return `
    <div class="drip-kpi-grid">
      ${dripKpi('Paperclip', paperclip.ok ? 'Online' : 'Down', paperclip.ok ? 'success' : 'danger', 'http://127.0.0.1:3100')}
      ${dripKpi('Drip app', dripApp.ok ? 'Online' : 'Down', dripApp.ok ? 'success' : 'danger', 'http://127.0.0.1:3001')}
      ${dripKpi('Backend 8001', backend.port_open ? 'Port open' : 'No listener', backend.port_open ? 'success' : 'warning', backend.http_status ? `HTTP ${backend.http_status}` : 'probe')}
      ${dripKpi('Agents', String(dashboard.agents?.active ?? agents.length), 'info', `${dashboard.agents?.error ?? 0} errors · ${dashboard.agents?.running ?? 0} running`)}
      ${dripKpi('Open issues', String(dashboard.tasks?.open ?? issues.length), (dashboard.tasks?.blocked || 0) > 0 ? 'warning' : 'success', `${dashboard.tasks?.blocked ?? 0} blocked`)}
      ${dripKpi('Approvals', String(dashboard.pendingApprovals ?? pendingApprovals.length), (dashboard.pendingApprovals || pendingApprovals.length) > 0 ? 'warning' : 'success', 'pending')}
    </div>

    <div class="grid grid-2 start-main-grid">
      <div class="card start-card">
        <div class="card-header"><span class="card-title">System health</span>${statusBadge(paperclip.health?.status || (paperclip.ok ? 'ok' : 'down'))}</div>
        <div class="drip-health-list">
          ${healthRow('Paperclip API', paperclip.ok, paperclip.health ? `${paperclip.health.version || 'unknown'} · ${paperclip.health.deploymentMode || ''} · authReady=${paperclip.health.authReady}` : paperclip.error)}
          ${healthRow('Drip frontend', dripApp.ok, dripApp.title || dripApp.error || 'Next app on 3001')}
          ${healthRow('Drip backend', backend.port_open, backend.http_status ? `Port 8001 open · HTTP ${backend.http_status}` : backend.error || 'Port check')}
          ${healthRow('Live agent runs', liveRuns.length === 0, `${liveRuns.length} currently running`)}
        </div>
      </div>

      <div class="card start-card">
        <div class="card-header"><span class="card-title">Quick links</span><span class="badge badge-accent">Drip</span></div>
        <div class="quick-link-list">
          ${dripQuickLink('http://127.0.0.1:3100/companies/df948710-2ff9-4d1f-821f-f59550cb4fcf', 'Paperclip Drip company', 'Agents, issues, approvals, activity')}
          ${dripQuickLink('http://127.0.0.1:3100/companies/df948710-2ff9-4d1f-821f-f59550cb4fcf/issues', 'Paperclip issues', 'Backlog, blockers and active work')}
          ${dripQuickLink('http://127.0.0.1:3100/companies/df948710-2ff9-4d1f-821f-f59550cb4fcf/approvals', 'Approvals', 'Owner approval queue')}
          ${dripQuickLink('http://127.0.0.1:3001', 'Drip app frontend', 'Customer/product surface')}
        </div>
      </div>
    </div>

    <div class="grid grid-2 start-main-grid">
      <div class="card start-card">
        <div class="card-header"><span class="card-title">Active agents</span><span class="badge badge-info">${agents.length}</span></div>
        <div class="agent-mini-list">
          ${agents.length ? agents.map(a => `<div class="agent-mini-row"><div><strong>${escapeHtml(a.name || a.role)}</strong><small>${escapeHtml(a.role || '')} · ${escapeHtml(a.adapterType || '')}</small></div>${statusBadge(a.status)}</div>`).join('') : '<p class="text-muted text-sm">No agents returned.</p>'}
        </div>
      </div>

      <div class="card start-card">
        <div class="card-header"><span class="card-title">Approvals & recent heartbeats</span><span class="badge ${pendingApprovals.length ? 'badge-warning' : 'badge-success'}">${pendingApprovals.length} pending</span></div>
        <div class="drip-compact-list">
          ${(pendingApprovals.length ? pendingApprovals : approvals.slice(0,3)).map(a => `<div class="drip-compact-row"><strong>${escapeHtml(a.type || 'approval')}</strong><span>${escapeHtml(a.status || '')}</span></div>`).join('') || '<p class="text-muted text-sm">No approvals returned.</p>'}
          <div class="divider"></div>
          ${heartbeats.slice(0,3).map(h => `<div class="drip-compact-row"><strong>${escapeHtml(h.status || 'heartbeat')}</strong><span>${escapeHtml((h.startedAt || '').slice(0,16).replace('T',' '))}</span></div>`).join('') || '<p class="text-muted text-sm">No heartbeat runs returned.</p>'}
        </div>
      </div>
    </div>

    <div class="card start-card">
      <div class="card-header"><span class="card-title">Open / blocked work</span><span class="badge ${(dashboard.tasks?.blocked || 0) ? 'badge-warning' : 'badge-success'}">${dashboard.tasks?.blocked ?? 0} blocked</span></div>
      <div class="issue-strip">
        ${issues.length ? issues.slice(0,6).map(i => `<div class="issue-card"><div class="issue-status">${statusBadge(i.status)}</div><strong>${escapeHtml(i.title || 'Untitled issue')}</strong><p>${escapeHtml((i.description || '').slice(0,180))}${(i.description || '').length > 180 ? '…' : ''}</p></div>`).join('') : '<p class="text-muted text-sm">No open issues returned.</p>'}
      </div>
    </div>

    <div class="card start-card">
      <div class="card-header"><span class="card-title">One-click Drip actions</span><span class="badge badge-accent">Hermes routed</span></div>
      <div class="drip-action-grid">
        ${dripAction('Owner report', 'Lag en Drip Owner-Proxy control report basert på nåværende status: Paperclip, agents, issues, approvals, blockers, og neste handlinger.')}
        ${dripAction('Fix blockers', 'Gå gjennom Drip/Paperclip blockers og foreslå trygg rekkefølge for å fikse dem uten publisering, spend eller kundeendringer.')}
        ${dripAction('Customer readiness', 'Vurder om Drip er klar for neste kunde/pilot. Skill mellom verifisert, antakelser og blockers.')}
        ${dripAction('Create work plan', 'Lag en konkret Drip/Paperclip arbeidsplan med agent-roller, acceptance criteria, kvalitetssjekk og verifikasjon.')}
      </div>
    </div>
  `;
}

function dripKpi(label, value, tone, hint) {
  return `<div class="drip-kpi ${tone}"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong><small>${escapeHtml(hint || '')}</small></div>`;
}

function healthRow(label, ok, detail) {
  return `<div class="health-row"><div><strong>${escapeHtml(label)}</strong><small>${escapeHtml(detail || '')}</small></div>${statusBadge(ok ? 'ok' : 'warn')}</div>`;
}

function dripLane(icon, title, desc, prompts) {
  return `<div class="card domain-card drip-lane"><div class="domain-icon">${icon}</div><strong>${escapeHtml(title)}</strong><p class="text-muted text-sm">${escapeHtml(desc)}</p><div class="domain-actions">${prompts.map(([label, prompt]) => `<button class="btn btn-sm" onclick="quickAskDrip('${encodeURIComponent(prompt)}')">${escapeHtml(label)}</button>`).join('')}</div></div>`;
}

function dripAction(label, prompt) {
  return `<button class="quick-row" onclick="quickAskDrip('${encodeURIComponent(prompt)}')"><span><strong>${escapeHtml(label)}</strong><small>Send to Hermes Owner Proxy</small></span><span class="quick-row-action">→</span></button>`;
}

function dripQuickLink(url, title, desc) {
  return `<button class="quick-row" onclick="window.open('${url}', '_blank')"><span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(desc)}</small></span><span class="quick-row-action">↗</span></button>`;
}

async function quickAskDrip(encodedPrompt) {
  const prompt = decodeURIComponent(encodedPrompt);
  localStorage.setItem('agenticQuickPrompt', JSON.stringify({ agent: 'hermes', prompt }));
  await navigate('chat');
  if (window.sendQuickPrompt) sendQuickPrompt('hermes', prompt);
}
