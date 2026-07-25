async function renderQuickStart() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
    <section class="start-hero">
      <div class="start-hero-content">
        <div class="eyebrow"><span class="pulse-dot"></span> Local command center · port 8080</div>
        <h1>Nolan Quick Start</h1>
        <p>Et ryddig startpunkt for Hermes, OpenCode, Drip, research, dev, content og travel — uten at du må huske hvilken profil eller knapp som gjelder.</p>
        <div class="hero-actions">
          <button class="btn btn-primary btn-lg" onclick="quickAskHermes('Hva bør jeg gjøre nå? Svar kort og konkret på norsk, og skill mellom Hermes Workspace, Agentic OS 8080 og profilene.')">⚡ Ask Hermes</button>
          <button class="btn btn-lg" onclick="navigate('drip-system')">💧 Drip System</button>
          <button class="btn btn-lg" onclick="navigate('chat')">💬 Open Chat</button>
          <button class="btn btn-lg" onclick="navigate('kanban')">📌 Task Board</button>
        </div>
      </div>
      <div class="start-hero-panel">
        <div class="panel-label">Best default</div>
        <div class="panel-title">Use Hermes for real work</div>
        <p>8080 is the button/dashboard layer. For verified execution, use Hermes TUI/Workspace or the right profile.</p>
        <div class="mini-status-grid">
          <span><strong>3000</strong> Workspace</span>
          <span><strong>8080</strong> Dashboard</span>
          <span><strong>dev</strong> Code</span>
          <span><strong>drip</strong> Paperclip</span>
        </div>
      </div>
    </section>

    <div class="start-section-title">Choose the right path</div>
    <div class="start-path-grid">
      ${pathCard('💬', 'Quick question / planning', 'Hermes chat is the default for decisions, planning, memory, coordination and “what now?” work.', 'Open Hermes Chat', "navigate('chat')", 'primary')}
      ${pathCard('🧩', 'Repeatable workflow', 'Use Skills for planning, debugging, review, backups, TDD and content drafting.', 'Open Skills', "navigate('skills')")}
      ${pathCard('📌', 'Bigger task', 'Use Kanban/Goals when a task has scope, blockers, handoffs or multiple steps.', 'Open Board', "navigate('kanban')")}
      ${pathCard('🏥', 'Something feels broken', 'Check agent health, recent errors and router state before guessing.', 'Health Check', "navigate('agent-health')")}
    </div>

    <div class="grid grid-2 start-main-grid">
      <div class="card start-card">
        <div class="card-header"><span class="card-title">Local control panels</span><span class="badge badge-success">localhost</span></div>
        <div class="quick-link-list">
          ${quickLink('http://localhost:8080/?v=3#quick-start', 'Agentic OS 8080', 'This lightweight task/skill dashboard')}
          <button class="quick-row" onclick="navigate('drip-system')"><span><strong>Drip System 8080</strong><small>Paperclip, Drip app, agents, issues, approvals</small></span><span class="quick-row-action">Open</span></button>
          ${quickLink('http://127.0.0.1:3000/', 'Hermes Workspace 3000', 'Main Hermes web workspace')}
          ${quickLink('http://127.0.0.1:3000/swarm', 'Hermes Swarm', 'Multi-worker / swarm view')}
          ${quickLink('http://127.0.0.1:3000/conductor', 'Hermes Conductor', 'Routing / orchestration view')}
          ${quickLink('http://127.0.0.1:3000/profiles', 'Hermes Profiles', 'default, dev, drip, research, travel')}
        </div>
      </div>

      <div class="card start-card">
        <div class="card-header"><span class="card-title">Terminal commands</span><span class="badge badge-accent">click to copy</span></div>
        <div class="quick-command-list">
          ${quickCommand('hermes', 'Open Hermes TUI')}
          ${quickCommand('hermes --cli', 'Force classic Hermes CLI')}
          ${quickCommand('dev', 'Open dev profile')}
          ${quickCommand('drip', 'Open Drip/Paperclip profile')}
          ${quickCommand('research', 'Open research profile')}
          ${quickCommand('travel', 'Open travel profile')}
        </div>
      </div>
    </div>

    <div class="start-section-title">One-click prompts</div>
    <div class="grid grid-3 domain-grid">
      ${domainCard('🛠', 'Dev / code', 'Use dev profile + OpenCode only when files/tests/builds are involved.', [
        ['Repo status', 'Check this repo status and suggest safe next dev steps without changing files'],
        ['Debug plan', 'Use systematic debugging to diagnose the current issue before editing files'],
      ], 'opencode')}
      ${domainCard('🏢', 'Drip / Paperclip', 'Use the drip profile for Paperclip and agency operations. Keep global Hermes clean.', [
        ['Drip plan', 'Lag en konkret Drip/Paperclip taskplan med verifikasjon og stopp-kriterier'],
        ['Ops checklist', 'Lag en kort operasjonell sjekkliste for neste Drip-arbeidsøkt'],
      ], 'hermes')}
      ${domainCard('🔎', 'Research', 'Use research profile for scans, synthesis, YouTube/video ingestion, papers and market research.', [
        ['Research brief', 'Lag en kort research brief med kilder, antakelser og neste steg'],
        ['Video workflow', 'Planlegg hvordan en YouTube/video skal inntas og oppsummeres uten å miste evidens'],
      ], 'hermes')}
      ${domainCard('🎬', 'Content', 'Use this for scam-safety scripts, sources, reenactments and production workflows.', [
        ['Scam video plan', 'Lag en konkret plan for neste scam-safety video med kilder, scener og voice notes'],
        ['Hook ideas', 'Lag 10 sterke hooks for en engelsk scam-safety video uten kjip template-stil'],
      ], 'hermes')}
      ${domainCard('🧠', 'Memory / cleanup', 'Hermes profile memory is primary; 8080 memory is only local dashboard context.', [
        ['Cleanup plan', 'Lag en plan for å rydde gamle lokale AI-services og porter uten å ødelegge noe'],
        ['System map', 'Oppsummer forskjellen på Hermes TUI, Workspace 3000 og Agentic OS 8080'],
      ], 'hermes')}
      ${domainCard('✈️', 'Travel / planning', 'Use the travel profile for travel planning; 8080 only tracks tasks if useful.', [
        ['Travel workflow', 'Lag en enkel workflow for når jeg bør bruke travel-profilen versus 8080 board'],
        ['Itinerary task', 'Lag en strukturert reiseplan-task med avklaringer og sjekkliste'],
      ], 'hermes')}
    </div>

    <div class="card rule-card">
      <div>
        <div class="card-title">Rule of thumb</div>
        <p class="text-muted text-sm">Use 8080 when you need a dashboard. Use Hermes TUI/Workspace when you need actual execution, profile-specific context, tools, gateway, or verified completion.</p>
      </div>
      <button class="btn btn-primary" onclick="quickAskHermes('Gi meg en konkret anbefaling: skal jeg bruke 8080, Workspace 3000, Hermes TUI, eller en profil for oppgaven min?')">Help me choose</button>
    </div>
  `;
}

function pathCard(icon, title, desc, button, action, tone = '') {
  return `<div class="path-card ${tone}"><div class="path-icon">${icon}</div><div><strong>${escapeHtml(title)}</strong><p>${escapeHtml(desc)}</p></div><button class="btn btn-sm ${tone === 'primary' ? 'btn-primary' : ''}" onclick="${action}">${escapeHtml(button)}</button></div>`;
}

function quickLink(url, title, desc) {
  return `<button class="quick-row" onclick="window.open('${url}', '_blank')"><span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(desc)}</small></span><span class="quick-row-action">↗</span></button>`;
}

function quickCommand(cmd, desc) {
  return `<button class="quick-row" onclick="copyQuickCommand('${escapeHtml(cmd)}')"><span><strong><code>${escapeHtml(cmd)}</code></strong><small>${escapeHtml(desc)}</small></span><span class="quick-row-action">Copy</span></button>`;
}

function domainCard(icon, title, desc, prompts, agent) {
  return `<div class="card domain-card"><div class="domain-icon">${icon}</div><strong>${escapeHtml(title)}</strong><p class="text-muted text-sm">${escapeHtml(desc)}</p><div class="domain-actions">${prompts.map(([label, prompt]) => `<button class="btn btn-sm" onclick="quickAsk('${agent}', '${encodeURIComponent(prompt)}')">${escapeHtml(label)}</button>`).join('')}</div></div>`;
}

async function copyQuickCommand(cmd) {
  const text = cmd.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied: ${text}`, 'success');
  } catch {
    showModal('Copy command', `<pre style="white-space:pre-wrap">${escapeHtml(text)}</pre>`, `<button class="btn btn-primary" onclick="closeModal()">Close</button>`);
  }
}

async function quickAsk(agent, encodedPrompt) {
  const prompt = decodeURIComponent(encodedPrompt);
  localStorage.setItem('agenticQuickPrompt', JSON.stringify({ agent, prompt }));
  await navigate('chat');
  if (window.sendQuickPrompt) sendQuickPrompt(agent, prompt);
}

function quickAskHermes(prompt) {
  quickAsk('hermes', encodeURIComponent(prompt));
}
