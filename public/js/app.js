/* ─────────────────────────────────────────────────────────────────────────────
   TSun API — Frontend JS
   ───────────────────────────────────────────────────────────────────────────── */

const BASE = '';   // same-origin; change to e.g. 'https://your-api.vercel.app' for external

/* ══════════════════════════════════════════════════════════════════════════════
   ENDPOINT DEFINITIONS
   ══════════════════════════════════════════════════════════════════════════════ */
const ENDPOINTS = [

  /* ── Discord: User info ──────────────────────────────────────────────────── */
  {
    id: 'user-avatar',
    cat: 'discord',
    title: 'User Avatar & Profile',
    path: '/api/{userId}',
    description: 'Returns full avatar info, banner, accent colour, badges and user flags for any Discord user.',
    tags: ['discord'],
    params: [
      { name: 'userId', type: 'path', desc: 'Discord user snowflake ID (17–20 digits)' },
      { name: 'format', type: 'query', desc: 'Image format: png | webp | gif' },
    ],
    inputs: [
      { key: 'userId', label: 'User ID', placeholder: '773952016036790272', path: true },
      { key: 'format', label: 'Format (optional)', placeholder: 'png', query: true },
    ],
    buildUrl: (v) => `/api/${v.userId}${qs({ format: v.format })}`,
  },

  {
    id: 'user-raw',
    cat: 'discord',
    title: 'Raw User Data',
    path: '/api/user/{userId}/raw',
    description: 'Returns the raw Discord user object including all fields: flags, banner_color, avatar_decoration_data and more.',
    tags: ['discord'],
    params: [
      { name: 'userId', type: 'path', desc: 'Discord user snowflake ID' },
    ],
    inputs: [
      { key: 'userId', label: 'User ID', placeholder: '773952016036790272', path: true },
    ],
    buildUrl: (v) => `/api/user/${v.userId}/raw`,
  },

  /* ── Discord: Avatar images ──────────────────────────────────────────────── */
  {
    id: 'pfp-image',
    cat: 'discord',
    title: 'Avatar Image (512px)',
    path: '/api/pfp/{userId}/image',
    description: 'Returns the actual avatar image at 512 × 512. Pipe-streams the CDN image directly.',
    tags: ['discord', 'image'],
    params: [
      { name: 'userId', type: 'path', desc: 'Discord user snowflake ID' },
      { name: 'format', type: 'query', desc: 'png | webp | gif' },
    ],
    inputs: [
      { key: 'userId', label: 'User ID', placeholder: '773952016036790272', path: true },
      { key: 'format', label: 'Format', placeholder: 'png', query: true },
    ],
    buildUrl: (v) => `/api/pfp/${v.userId}/image${qs({ format: v.format })}`,
    isImage: true,
  },

  {
    id: 'pfp-small',
    cat: 'discord',
    title: 'Avatar Image (128px)',
    path: '/api/pfp/{userId}/smallimage',
    description: 'Returns the avatar at 128 × 128 — great for thumbnails and compact UIs.',
    tags: ['discord', 'image'],
    params: [
      { name: 'userId', type: 'path', desc: 'Discord user snowflake ID' },
      { name: 'format', type: 'query', desc: 'png | webp | gif' },
    ],
    inputs: [
      { key: 'userId', label: 'User ID', placeholder: '773952016036790272', path: true },
      { key: 'format', label: 'Format', placeholder: 'png', query: true },
    ],
    buildUrl: (v) => `/api/pfp/${v.userId}/smallimage${qs({ format: v.format })}`,
    isImage: true,
  },

  {
    id: 'pfp-big',
    cat: 'discord',
    title: 'Avatar Image (1024px)',
    path: '/api/pfp/{userId}/bigimage',
    description: 'Returns the avatar at 1024 × 1024.',
    tags: ['discord', 'image'],
    params: [
      { name: 'userId', type: 'path', desc: 'Discord user snowflake ID' },
      { name: 'format', type: 'query', desc: 'png | webp | gif' },
    ],
    inputs: [
      { key: 'userId', label: 'User ID', placeholder: '773952016036790272', path: true },
      { key: 'format', label: 'Format', placeholder: 'png', query: true },
    ],
    buildUrl: (v) => `/api/pfp/${v.userId}/bigimage${qs({ format: v.format })}`,
    isImage: true,
  },

  {
    id: 'pfp-superbig',
    cat: 'discord',
    title: 'Avatar Image (4096px)',
    path: '/api/pfp/{userId}/superbigimage',
    description: 'Returns the highest quality avatar at 4096 × 4096.',
    tags: ['discord', 'image'],
    params: [
      { name: 'userId', type: 'path', desc: 'Discord user snowflake ID' },
      { name: 'format', type: 'query', desc: 'png | webp | gif' },
    ],
    inputs: [
      { key: 'userId', label: 'User ID', placeholder: '773952016036790272', path: true },
      { key: 'format', label: 'Format', placeholder: 'png', query: true },
    ],
    buildUrl: (v) => `/api/pfp/${v.userId}/superbigimage${qs({ format: v.format })}`,
    isImage: true,
  },

  {
    id: 'pfp-custom',
    cat: 'discord',
    title: 'Avatar — Custom Size',
    path: '/api/pfp/{userId}/{size}',
    description: 'Returns the avatar at any allowed size: 16, 32, 64, 128, 256, 512, 1024, 2048, 4096.',
    tags: ['discord', 'image'],
    params: [
      { name: 'userId', type: 'path', desc: 'Discord user snowflake ID' },
      { name: 'size',   type: 'path', desc: '16 | 32 | 64 | 128 | 256 | 512 | 1024 | 2048 | 4096' },
      { name: 'format', type: 'query', desc: 'png | webp | gif' },
    ],
    inputs: [
      { key: 'userId', label: 'User ID', placeholder: '773952016036790272', path: true },
      { key: 'size',   label: 'Size',    placeholder: '256', path: true, type: 'select',
        options: ['16','32','64','128','256','512','1024','2048','4096'] },
      { key: 'format', label: 'Format',  placeholder: 'png', query: true },
    ],
    buildUrl: (v) => `/api/pfp/${v.userId}/${v.size || 256}${qs({ format: v.format })}`,
    isImage: true,
  },

  /* ── Discord: Banner ─────────────────────────────────────────────────────── */
  {
    id: 'banner-json',
    cat: 'discord',
    title: 'Banner URL',
    path: '/api/banner/{userId}',
    description: 'Returns banner URL JSON. Returns 404 with a message if the user has no banner set.',
    tags: ['discord'],
    params: [
      { name: 'userId', type: 'path',  desc: 'Discord user snowflake ID' },
      { name: 'size',   type: 'query', desc: 'Image size (default 512)' },
      { name: 'format', type: 'query', desc: 'png | webp | gif' },
    ],
    inputs: [
      { key: 'userId', label: 'User ID', placeholder: '773952016036790272', path: true },
      { key: 'size',   label: 'Size',    placeholder: '512', query: true },
      { key: 'format', label: 'Format',  placeholder: 'png', query: true },
    ],
    buildUrl: (v) => `/api/banner/${v.userId}${qs({ size: v.size, format: v.format })}`,
  },

  {
    id: 'banner-image',
    cat: 'discord',
    title: 'Banner Image',
    path: '/api/banner/{userId}/image',
    description: 'Streams the actual banner image. Returns 404 if the user has no banner.',
    tags: ['discord', 'image'],
    params: [
      { name: 'userId', type: 'path',  desc: 'Discord user snowflake ID' },
      { name: 'size',   type: 'query', desc: 'Image size (default 512)' },
      { name: 'format', type: 'query', desc: 'png | webp | gif' },
    ],
    inputs: [
      { key: 'userId', label: 'User ID', placeholder: '773952016036790272', path: true },
      { key: 'size',   label: 'Size',    placeholder: '512', query: true },
      { key: 'format', label: 'Format',  placeholder: 'png', query: true },
    ],
    buildUrl: (v) => `/api/banner/${v.userId}/image${qs({ size: v.size, format: v.format })}`,
    isImage: true,
    imageCls: 'banner-img',
  },

  /* ── Discord: Batch ──────────────────────────────────────────────────────── */
  {
    id: 'batch',
    cat: 'discord',
    title: 'Batch Users',
    path: '/api/batch',
    description: 'Fetch up to 50 Discord users in a single request. Separate IDs with | , or ;. Returns successful and failed counts.',
    tags: ['discord'],
    params: [
      { name: 'ids',    type: 'query', desc: 'User IDs separated by | , or ; (max 50)' },
      { name: 'size',   type: 'query', desc: 'Avatar size (default 512)' },
      { name: 'format', type: 'query', desc: 'png | webp | gif' },
    ],
    inputs: [
      { key: 'ids',    label: 'User IDs', placeholder: '773952016036790272|804955810820128798', query: true },
      { key: 'size',   label: 'Size',     placeholder: '512', query: true },
      { key: 'format', label: 'Format',   placeholder: 'png', query: true },
    ],
    buildUrl: (v) => `/api/batch${qs({ ids: v.ids, size: v.size, format: v.format })}`,
  },

  /* ── Multi-source ────────────────────────────────────────────────────────── */
  {
    id: 'avatar-multi',
    cat: 'discord',
    title: 'Multi-Source Avatar',
    path: '/api/avatar/{identifier}',
    description: 'Auto-detects whether the identifier is a Discord snowflake or a GitHub username. Falls back gracefully across both sources.',
    tags: ['discord', 'github'],
    params: [
      { name: 'identifier', type: 'path',  desc: 'Discord user ID or GitHub username' },
      { name: 'source',     type: 'query', desc: 'auto | discord | github (default: auto)' },
      { name: 'size',       type: 'query', desc: 'Avatar size (default 512)' },
    ],
    inputs: [
      { key: 'identifier', label: 'Identifier', placeholder: 'torvalds or 773952016036790272', path: true },
      { key: 'source',     label: 'Source',     placeholder: 'auto', query: true, type: 'select',
        options: ['auto','discord','github'] },
      { key: 'size',       label: 'Size',       placeholder: '512', query: true },
    ],
    buildUrl: (v) => `/api/avatar/${v.identifier}${qs({ source: v.source, size: v.size })}`,
  },

  /* ── GitHub ──────────────────────────────────────────────────────────────── */
  {
    id: 'github-user',
    cat: 'github',
    title: 'GitHub User Info',
    path: '/api/github/{username}',
    description: 'Returns GitHub user profile: avatar, bio, followers, following, public repos, location and more.',
    tags: ['github'],
    params: [
      { name: 'username', type: 'path', desc: 'GitHub username' },
    ],
    inputs: [
      { key: 'username', label: 'Username', placeholder: 'torvalds', path: true },
    ],
    buildUrl: (v) => `/api/github/${v.username}`,
  },

  {
    id: 'github-pfp',
    cat: 'github',
    title: 'GitHub Avatar Image',
    path: '/api/github/{username}/pfp',
    description: 'Streams the GitHub user\'s profile picture image directly.',
    tags: ['github', 'image'],
    params: [
      { name: 'username', type: 'path', desc: 'GitHub username' },
    ],
    inputs: [
      { key: 'username', label: 'Username', placeholder: 'torvalds', path: true },
    ],
    buildUrl: (v) => `/api/github/${v.username}/pfp`,
    isImage: true,
    imageCls: 'square',
  },

  {
    id: 'github-repos',
    cat: 'github',
    title: 'GitHub Repositories',
    path: '/api/github/{username}/repos',
    description: 'Returns a list of public repositories with stars, forks, language, topics, and last updated timestamp.',
    tags: ['github'],
    params: [
      { name: 'username', type: 'path',  desc: 'GitHub username' },
      { name: 'limit',    type: 'query', desc: 'Max repos to return (default 30, max 100)' },
      { name: 'sort',     type: 'query', desc: 'Sort by: updated | created | pushed | full_name' },
    ],
    inputs: [
      { key: 'username', label: 'Username', placeholder: 'torvalds', path: true },
      { key: 'limit',    label: 'Limit',    placeholder: '30', query: true },
      { key: 'sort',     label: 'Sort by',  placeholder: 'updated', query: true, type: 'select',
        options: ['updated','created','pushed','full_name'] },
    ],
    buildUrl: (v) => `/api/github/${v.username}/repos${qs({ limit: v.limit, sort: v.sort })}`,
  },

  {
    id: 'github-gists',
    cat: 'github',
    title: 'GitHub Gists',
    path: '/api/github/{username}/gists',
    description: 'Returns all public gists for a GitHub user with file names, description and timestamps.',
    tags: ['github'],
    params: [
      { name: 'username', type: 'path', desc: 'GitHub username' },
    ],
    inputs: [
      { key: 'username', label: 'Username', placeholder: 'torvalds', path: true },
    ],
    buildUrl: (v) => `/api/github/${v.username}/gists`,
  },

  /* ── System ──────────────────────────────────────────────────────────────── */
  {
    id: 'status',
    cat: 'system',
    title: 'API Status',
    path: '/api/status',
    description: 'Returns the live status of Discord API, GitHub API and the in-process cache.',
    tags: ['system'],
    params: [],
    inputs: [],
    buildUrl: () => `/api/status`,
  },

  {
    id: 'status-services',
    cat: 'system',
    title: 'Services Status',
    path: '/api/status/services',
    description: 'Returns per-service status objects with response times and 24h uptime percentages.',
    tags: ['system'],
    params: [],
    inputs: [],
    buildUrl: () => `/api/status/services`,
  },

  {
    id: 'status-embed',
    cat: 'system',
    title: 'Status Badge SVG',
    path: '/api/status/embed',
    description: 'Returns a live SVG badge you can embed anywhere. Supports dark/light themes and custom colours.',
    tags: ['system', 'image'],
    params: [
      { name: 'theme',   type: 'query', desc: 'dark | light (default: dark)' },
      { name: 'label',   type: 'query', desc: 'Custom label text (default: "API Status")' },
      { name: 'size',    type: 'query', desc: 'sm | md | lg (default: md)' },
      { name: 'rounded', type: 'query', desc: 'true | false (default: true)' },
      { name: 'border',  type: 'query', desc: 'true | false (default: false)' },
    ],
    inputs: [
      { key: 'theme',   label: 'Theme',   placeholder: 'dark', query: true, type: 'select', options: ['dark','light'] },
      { key: 'label',   label: 'Label',   placeholder: 'API Status', query: true },
      { key: 'size',    label: 'Size',    placeholder: 'md', query: true, type: 'select', options: ['sm','md','lg'] },
      { key: 'rounded', label: 'Rounded', placeholder: 'true', query: true },
      { key: 'border',  label: 'Border',  placeholder: 'false', query: true },
    ],
    buildUrl: (v) => `/api/status/embed${qs({ theme: v.theme, label: v.label, size: v.size, rounded: v.rounded, border: v.border })}`,
    isImage: true,
    imageCls: 'square',
  },

  {
    id: 'version',
    cat: 'system',
    title: 'Version Info',
    path: '/api/version',
    description: 'Returns the current API version, environment, and a full changelog.',
    tags: ['system'],
    params: [],
    inputs: [],
    buildUrl: () => `/api/version`,
  },
];

/* ══════════════════════════════════════════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════════════════════════════════════════ */
function qs(obj) {
  const pairs = Object.entries(obj).filter(([, v]) => v !== '' && v !== null && v !== undefined);
  return pairs.length ? '?' + pairs.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&') : '';
}

function syntaxHighlight(json) {
  if (typeof json !== 'string') json = JSON.stringify(json, null, 2);
  return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
    let cls = 'json-num';
    if (/^"/.test(match)) {
      cls = /:$/.test(match) ? 'json-key' : 'json-str';
    } else if (/true|false/.test(match)) {
      cls = 'json-bool';
    } else if (/null/.test(match)) {
      cls = 'json-null';
    }
    return `<span class="${cls}">${match}</span>`;
  });
}

function formatPath(path) {
  return path.replace(/\{([^}]+)\}/g, '<span>{$1}</span>');
}

/* ══════════════════════════════════════════════════════════════════════════════
   CARD RENDERING
   ══════════════════════════════════════════════════════════════════════════════ */
function buildCard(ep) {
  const card = document.createElement('article');
  card.className = 'ep-card';
  card.dataset.cat = ep.cat;
  card.dataset.id  = ep.id;

  const tagHTML = ep.tags.map(t => `<span class="tag tag--${t}">${t.toUpperCase()}</span>`).join('');

  card.innerHTML = `
    <div class="ep-card__top">
      <div class="ep-card__badges">
        <span class="tag tag--get">GET</span>
        ${tagHTML}
      </div>
      <button class="ep-card__try-btn" aria-label="Test ${ep.title}">Try it →</button>
    </div>
    <div class="ep-card__path">${formatPath(ep.path)}</div>
    <p class="ep-card__desc">${ep.description}</p>
    ${ep.params.length ? `<p class="ep-card__params">${ep.params.map(p => `?${p.name}`).join('  ')}</p>` : ''}
  `;

  card.addEventListener('click', () => openModal(ep));
  return card;
}

function renderCards(filter = 'all') {
  const grid = document.getElementById('endpoint-grid');
  grid.innerHTML = '';
  const list = filter === 'all' ? ENDPOINTS : ENDPOINTS.filter(e => e.cat === filter);
  list.forEach(ep => grid.appendChild(buildCard(ep)));
}

/* ══════════════════════════════════════════════════════════════════════════════
   MODAL
   ══════════════════════════════════════════════════════════════════════════════ */
const backdrop  = document.getElementById('modal-backdrop');
const modalPath = document.getElementById('modal-path');
const modalDesc = document.getElementById('modal-desc');
const modalParamsSection = document.getElementById('modal-params-section');
const modalParams = document.getElementById('modal-params');
const modalInputs = document.getElementById('modal-inputs');
const modalRun  = document.getElementById('modal-run');
const modalResult = document.getElementById('modal-result');
const resultStatus = document.getElementById('result-status');
const resultTime   = document.getElementById('result-time');
const resultBody   = document.getElementById('result-body');
const resultPreview = document.getElementById('result-preview');
const resultCopy   = document.getElementById('result-copy');

let currentEp = null;

function openModal(ep) {
  currentEp = ep;

  modalPath.textContent = ep.path;
  modalDesc.textContent = ep.description;

  /* params table */
  if (ep.params.length) {
    modalParamsSection.style.display = '';
    modalParams.innerHTML = ep.params.map(p => `
      <div class="param-row">
        <span class="param-name">${p.name}</span>
        <span class="param-type">${p.type}</span>
        <span class="param-desc">${p.desc}</span>
      </div>
    `).join('');
  } else {
    modalParamsSection.style.display = 'none';
  }

  /* inputs */
  modalInputs.innerHTML = ep.inputs.map(inp => {
    if (inp.type === 'select') {
      const opts = inp.options.map(o => `<option value="${o}">${o}</option>`).join('');
      return `<div class="input-group">
        <label for="input-${inp.key}">${inp.label}</label>
        <select id="input-${inp.key}" data-key="${inp.key}">${opts}</select>
      </div>`;
    }
    return `<div class="input-group">
      <label for="input-${inp.key}">${inp.label}</label>
      <input id="input-${inp.key}" data-key="${inp.key}" type="text" placeholder="${inp.placeholder}" autocomplete="off" spellcheck="false" />
    </div>`;
  }).join('');

  /* reset result */
  modalResult.hidden = true;
  resultPreview.innerHTML = '';
  resultPreview.classList.remove('show');
  resultBody.innerHTML = '';

  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  /* focus first input */
  const first = modalInputs.querySelector('input, select');
  if (first) setTimeout(() => first.focus(), 80);
}

function closeModal() {
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

/* ── Send Request ── */
modalRun.addEventListener('click', async () => {
  if (!currentEp) return;

  const values = {};
  modalInputs.querySelectorAll('[data-key]').forEach(el => {
    values[el.dataset.key] = el.value.trim();
  });

  /* validate required path params */
  const missing = currentEp.inputs.filter(i => i.path && !values[i.key]);
  if (missing.length) {
    missing.forEach(m => {
      const el = document.getElementById(`input-${m.key}`);
      if (el) {
        el.style.boxShadow = 'inset 4px 4px 10px rgba(200,100,100,0.4), inset -3px -3px 8px rgba(255,200,200,0.8), 0 0 0 3px rgba(200,100,100,0.2)';
        setTimeout(() => { el.style.boxShadow = ''; }, 1600);
      }
    });
    return;
  }

  const url = BASE + currentEp.buildUrl(values);

  modalRun.classList.add('loading');
  modalRun.querySelector('.run-icon').textContent = '';
  modalResult.hidden = true;
  resultPreview.innerHTML = '';
  resultPreview.classList.remove('show');

  const start = performance.now();

  try {
    const res = await fetch(url);
    const elapsed = Math.round(performance.now() - start);
    const contentType = res.headers.get('content-type') || '';

    resultStatus.textContent = `${res.status} ${res.statusText}`;
    resultStatus.className = 'result-status ' + (res.ok ? 'ok' : 'error');
    resultTime.textContent = `${elapsed} ms`;

    if (contentType.startsWith('image/') || contentType.includes('svg')) {
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const img = document.createElement('img');
      img.src = objectUrl;
      img.alt = 'Response image';
      if (currentEp.imageCls) img.classList.add(currentEp.imageCls);
      resultPreview.appendChild(img);
      resultPreview.classList.add('show');
      resultBody.innerHTML = `<span class="json-str">"${contentType} — ${(blob.size / 1024).toFixed(1)} KB"</span>`;
    } else {
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        resultBody.innerHTML = syntaxHighlight(JSON.stringify(json, null, 2));
      } catch {
        resultBody.textContent = text;
      }

      /* auto-preview avatar/banner URL if present */
      try {
        const json = JSON.parse(text);
        const imgUrl = json.avatarUrl || json.bannerUrl || null;
        if (imgUrl && res.ok) {
          const img = document.createElement('img');
          img.src = imgUrl;
          img.alt = 'Avatar preview';
          if (json.bannerUrl && !json.avatarUrl) img.classList.add('banner-img');
          resultPreview.appendChild(img);
          resultPreview.classList.add('show');
        }
      } catch { /* noop */ }
    }

    modalResult.hidden = false;
  } catch (err) {
    const elapsed = Math.round(performance.now() - start);
    resultStatus.textContent = 'Network Error';
    resultStatus.className = 'result-status error';
    resultTime.textContent = `${elapsed} ms`;
    resultBody.textContent = err.message;
    modalResult.hidden = false;
  } finally {
    modalRun.classList.remove('loading');
    modalRun.querySelector('.run-icon').textContent = '▶';
    /* scroll result into view */
    modalResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

/* ── Copy ── */
resultCopy.addEventListener('click', () => {
  const text = resultBody.innerText;
  navigator.clipboard.writeText(text).then(() => {
    resultCopy.textContent = 'Copied!';
    setTimeout(() => (resultCopy.textContent = 'Copy'), 1500);
  });
});

/* ══════════════════════════════════════════════════════════════════════════════
   FILTER TABS
   ══════════════════════════════════════════════════════════════════════════════ */
document.querySelectorAll('.filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCards(btn.dataset.filter);
  });
});

/* ══════════════════════════════════════════════════════════════════════════════
   STATUS POLL
   ══════════════════════════════════════════════════════════════════════════════ */
async function pollStatus() {
  try {
    const res  = await fetch(`${BASE}/api/status`);
    const data = await res.json();

    const globalBadge = document.getElementById('global-status');
    const statusMap = { operational: 'Operational', degraded: 'Degraded', down: 'Down', unknown: 'Unknown' };
    const s = data.status || 'unknown';
    globalBadge.querySelector('.status-dot').parentNode.lastChild.textContent = ` ${statusMap[s] || s}`;
    globalBadge.className = `badge badge--status ${s !== 'operational' ? s : ''}`;

    const dSvc  = data.services?.discord  || {};
    const gSvc  = data.services?.github   || {};
    const cSvc  = data.services?.cache    || {};

    const setStatCard = (id, value, cls) => {
      const el = document.querySelector(`#${id} .stat-card__value`);
      if (el) { el.textContent = value; el.className = 'stat-card__value ' + (cls || ''); }
    };

    setStatCard('stat-discord', dSvc.status || '—', dSvc.status || '');
    setStatCard('stat-github',  gSvc.status || '—', gSvc.status || '');
    setStatCard('stat-cache', cSvc.stats?.size !== undefined ? cSvc.stats.size : '—', 'operational');
  } catch {
    /* fail silently */
  }
}

/* ══════════════════════════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════════════════════════ */
renderCards();
pollStatus();
setInterval(pollStatus, 30_000);
