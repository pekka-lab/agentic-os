async function renderChat() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-title">AI Chat</h1>
        <p class="page-subtitle">Hermes-first chat. Use OpenCode only for code/dev/file tasks. Gemini is intentionally disabled.</p>
      </div>
      <div class="btn-group">
        <button class="btn" onclick="clearChat()">🗑 Clear</button>
        <button class="btn" onclick="refreshChat()">🔄 Refresh</button>
      </div>
    </div>
    <div class="chat-layout">
      <div class="chat-sidebar">
        <div class="chat-agents-label">Agents</div>
        <div class="chat-agent active" data-agent="hermes" onclick="selectAgent('hermes')">
          <div class="agent-dot online"></div>
          <div>
            <div class="chat-agent-name">Hermes</div>
            <div class="chat-agent-desc">Default: planning, memory, skills, coordination</div>
          </div>
        </div>
        <div class="chat-agent" data-agent="opencode" onclick="selectAgent('opencode')">
          <div class="agent-dot online"></div>
          <div>
            <div class="chat-agent-name">OpenCode</div>
            <div class="chat-agent-desc">Code, DevOps, files, tests</div>
          </div>
        </div>
        <div style="margin-top:auto;padding:12px;font-size:11px;color:var(--text-muted);border-top:1px solid var(--border)">
          <div id="chatAgentStatus">Hermes • ready</div>
          <div style="margin-top:6px;line-height:1.4">Tip: keep general work in Hermes. Switch to OpenCode only when you want implementation work.</div>
        </div>
      </div>
      <div class="chat-main">
        <div id="chatMessages" class="chat-messages">
          <div class="chat-welcome">
            <div class="chat-welcome-icon">💬</div>
            <div class="chat-welcome-title">Agentic OS Chat</div>
            <div class="chat-welcome-desc">Hermes is the default operator. Use this for quick planning, skill execution, and local Agentic OS control.</div>
            <div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;justify-content:center">
              <button class="btn btn-sm" onclick="sendQuickPrompt('hermes','Forklar kort hvordan jeg bør bruke 8080-dashboardet akkurat nå')">🧭 What now?</button>
              <button class="btn btn-sm" onclick="sendQuickPrompt('hermes','Lag en enkel taskliste for å rydde og bruke Agentic OS 8080')">📌 Make tasks</button>
              <button class="btn btn-sm" onclick="sendQuickPrompt('opencode','Check this Agentic OS repo status without changing files')">🔍 Code status</button>
            </div>
          </div>
        </div>
        <div class="chat-input-area">
          <div class="chat-agent-indicator" id="chatAgentIndicator">hermes</div>
          <textarea id="chatInput" class="chat-input" rows="1" placeholder="Ask Hermes what to do next..." onkeydown="handleChatKey(event)"></textarea>
          <button class="btn btn-primary btn-icon" onclick="sendChatMessage()" id="chatSendBtn" title="Send">➤</button>
        </div>
      </div>
    </div>
  `;

  window._currentAgent = 'hermes';
  window._chatHistory = [];
  document.getElementById('chatInput').focus();

  try {
    const status = await api.getStatus();
    (status.agents || []).forEach(a => {
      const el = document.querySelector(`.chat-agent[data-agent="${a.name}"]`);
      if (el) el.querySelector('.agent-dot').className = `agent-dot ${a.status}`;
    });
    updateAgentStatusText();
  } catch {}

  await refreshChat();
}

function selectAgent(agent) {
  window._currentAgent = agent;
  document.querySelectorAll('.chat-agent').forEach(el => el.classList.remove('active'));
  const selected = document.querySelector(`.chat-agent[data-agent="${agent}"]`);
  if (selected) selected.classList.add('active');
  document.getElementById('chatAgentIndicator').textContent = agent;
  document.getElementById('chatInput').focus();
  updateAgentStatusText();
}

function updateAgentStatusText() {
  const el = document.getElementById('chatAgentStatus');
  if (el && window._currentAgent) {
    const agentEl = document.querySelector(`.chat-agent[data-agent="${window._currentAgent}"]`);
    const dot = agentEl ? agentEl.querySelector('.agent-dot').className : 'offline';
    el.textContent = `${window._currentAgent} • ${dot === 'agent-dot online' ? 'online' : dot.includes('warning') ? 'warning' : 'offline'}`;
  }
}

function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendChatMessage();
  }
  autoResizeTextarea(e.target);
}
function autoResizeTextarea(el) { el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 150) + 'px'; }

async function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  if (!message) return;
  const agent = window._currentAgent || 'hermes';
  input.value = '';
  input.style.height = 'auto';
  addChatMessage('user', message, agent);
  const typingId = showTypingIndicator(agent);
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 200000);
    const r = await api.chat(agent, message, controller);
    clearTimeout(timeoutId);
    removeTypingIndicator(typingId);
    addChatMessage('assistant', r.response.content, agent);
    window._chatHistory.push({ role: 'user', content: message, agent });
    window._chatHistory.push({ role: 'assistant', content: r.response.content, agent });
  } catch (err) {
    removeTypingIndicator(typingId);
    const msg = err.name === 'AbortError' ? 'Request timed out after 200s' : err.message;
    addChatMessage('assistant', `⚠ Error: ${msg}`, agent);
  }
}

function addChatMessage(role, content, agent) {
  const container = document.getElementById('chatMessages');
  const welcome = container.querySelector('.chat-welcome');
  if (welcome) welcome.style.display = 'none';
  const msg = document.createElement('div');
  msg.className = `chat-message ${role}`;
  msg.innerHTML = `<div class="chat-message-avatar">${role === 'user' ? '👤' : '🤖'}</div><div class="chat-message-body"><div class="chat-message-header"><span class="chat-message-agent">${role === 'user' ? 'You' : agent}</span><span class="chat-message-time">just now</span></div><div class="chat-message-content">${escapeHtml(content)}</div></div>`;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}
function showTypingIndicator(agent) {
  const container = document.getElementById('chatMessages');
  const id = 'typing-' + Date.now();
  const div = document.createElement('div');
  div.className = 'chat-message assistant';
  div.id = id;
  div.innerHTML = `<div class="chat-message-avatar">🤖</div><div class="chat-message-body"><div class="chat-message-header"><span class="chat-message-agent">${agent}</span></div><div class="typing-indicator"><span></span><span></span><span></span></div></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return id;
}
function removeTypingIndicator(id) { const el = document.getElementById(id); if (el) el.remove(); }
async function refreshChat() {
  try { const data = await api.getChatHistory(); const messages = data.messages || []; window._chatHistory = messages; renderChatHistory(messages); } catch {}
}
function renderChatHistory(messages) {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  const welcome = container.querySelector('.chat-welcome');
  if (welcome) welcome.style.display = 'none';
  container.querySelectorAll('.chat-message').forEach(el => el.remove());
  if (messages.length === 0) { if (welcome) welcome.style.display = ''; return; }
  messages.forEach(msg => {
    const div = document.createElement('div');
    div.className = `chat-message ${msg.role}`;
    div.innerHTML = `<div class="chat-message-avatar">${msg.role === 'user' ? '👤' : '🤖'}</div><div class="chat-message-body"><div class="chat-message-header"><span class="chat-message-agent">${msg.role === 'user' ? 'You' : msg.agent}</span><span class="chat-message-time">${timeAgo(msg.timestamp)}</span></div><div class="chat-message-content">${escapeHtml(msg.content)}</div></div>`;
    container.appendChild(div);
  });
  container.scrollTop = container.scrollHeight;
}
function clearChat() { document.querySelectorAll('#chatMessages .chat-message').forEach(el => el.remove()); const welcome = document.querySelector('.chat-welcome'); if (welcome) welcome.style.display = ''; window._chatHistory = []; }
function sendQuickPrompt(agent, message) { selectAgent(agent); document.getElementById('chatInput').value = message; sendChatMessage(); }
