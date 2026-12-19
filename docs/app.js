(() => {
  'use strict';

  const STORAGE_KEY = 'teleprompter-pro-v1';
  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const fileInput = document.getElementById('file-import');

  const ICONS = {
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z"/><path d="M13 3v7h7M8 14h8M8 17h6"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1 1.9-1.7 2.9-2.2-.5a7.8 7.8 0 0 1-1.7 1l-.8 2.1h-3.4l-.8-2.1a7.8 7.8 0 0 1-1.7-1l-2.2.5-1.7-2.9 1.1-1.9a7.3 7.3 0 0 1 0-2l-1.1-1.9 1.7-2.9 2.2.5a7.8 7.8 0 0 1 1.7-1L10.8 5h3.4l.8 2.1a7.8 7.8 0 0 1 1.7 1l2.2-.5 1.7 2.9-1.1 1.9a7.3 7.3 0 0 1-.1 2.6z" transform="translate(0 -2)"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.8c0-.8.9-1.3 1.6-.9l11 7.1a1.2 1.2 0 0 1 0 2L8.6 20.1c-.7.4-1.6-.1-1.6-.9z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5.5A1.5 1.5 0 0 1 7.5 4h1A1.5 1.5 0 0 1 10 5.5v13A1.5 1.5 0 0 1 8.5 20h-1A1.5 1.5 0 0 1 6 18.5zm8 0A1.5 1.5 0 0 1 15.5 4h1A1.5 1.5 0 0 1 18 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 8.8c0 5.1-8.8 10-8.8 10s-8.8-4.9-8.8-10A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5 4 4M4 20l4.2-.8L19 8.4a2.1 2.1 0 0 0-3-3L5.2 16.2z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m-5 5 5-5 5 5M4 20h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    rewind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V3m0 5h5M4.8 8a8.5 8.5 0 1 1-1 7"/><path d="M12 7v5l3 2"/></svg>',
    forward: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 8V3m0 5h-5M19.2 8a8.5 8.5 0 1 0 1 7"/><path d="M12 7v5l3 2"/></svg>',
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg>',
    bluetooth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7 7 10 10-5 4V3l5 4L7 17"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14Z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/></svg>'
  };

  const DEFAULTS = {
    theme: 'dark', accent: 'neutral', cardDensity: 'comfortable', showCardMeta: true,
    orientation: 'auto', mirror: false, readerFont: 38, readerLine: 1.5, readerWidth: 88,
    speed: 42, startDelay: 0, reducedMotion: false,
    remoteMap: { Space: 'toggle', Enter: 'toggle', ArrowUp: 'faster', ArrowDown: 'slower', ArrowLeft: 'rewind', ArrowRight: 'forward' }
  };

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { scripts: [], settings: { ...DEFAULTS } };
      const data = JSON.parse(raw);
      return {
        scripts: Array.isArray(data.scripts) ? data.scripts : [],
        settings: { ...DEFAULTS, ...(data.settings || {}), remoteMap: { ...DEFAULTS.remoteMap, ...((data.settings || {}).remoteMap || {}) } }
      };
    } catch (error) {
      console.warn('Не удалось прочитать локальные данные:', error);
      return { scripts: [], settings: { ...DEFAULTS } };
    }
  }

  const data = loadData();
  let route = 'home';
  let currentScriptId = null;
  let editorDirty = false;
  let reader = { active: false, playing: false, offset: 0, lastFrame: 0, raf: 0, controlsVisible: true, hideTimer: 0, wakeLock: null, returnRoute: 'home' };
  let toastTimer = 0;
  let waitingRemoteAction = null;
  let remoteTestActive = false;
  let lastDetectedKey = 'Пока не обнаружено';
  let installPrompt = null;

  function id() { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }
  function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function words(text) { return String(text || '').trim() ? String(text).trim().split(/\s+/u).length : 0; }
  function minutes(text) { const count = words(text); return count ? Math.max(1, Math.ceil(count / 130)) : 0; }
  function formatDate(value) {
    if (!value) return 'Ещё не изменён';
    try { return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(new Date(value)); }
    catch { return 'Недавно'; }
  }
  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch (error) { toast('Не удалось сохранить данные. Освободи место в памяти браузера.'); console.error(error); }
  }
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }
  function setTheme() {
    const root = document.documentElement;
    root.dataset.theme = data.settings.theme;
    root.dataset.accent = data.settings.accent;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', data.settings.theme === 'light' ? '#f4f4f2' : data.settings.theme === 'oled' ? '#000000' : '#101010');
    root.style.setProperty('--card-density', data.settings.cardDensity === 'compact' ? '.78' : '1');
    if (data.settings.reducedMotion) root.classList.add('reduce-motion'); else root.classList.remove('reduce-motion');
  }
  function getScript(scriptId) { return data.scripts.find(item => item.id === scriptId); }
  function createScript() {
    const item = { id: id(), title: '', content: '', favorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    data.scripts.unshift(item);
    persist();
    openEditor(item.id);
  }
  function openEditor(scriptId) {
    currentScriptId = scriptId;
    route = 'editor';
    editorDirty = false;
    render();
    const title = document.querySelector('[data-field="title"]');
    // Не открываем клавиатуру автоматически: редактор должен появляться спокойно.
  }
  function saveEditor(showMessage = false) {
    if (route !== 'editor' || !currentScriptId) return;
    const item = getScript(currentScriptId);
    if (!item) return;
    const titleEl = document.querySelector('[data-field="title"]');
    const contentEl = document.querySelector('[data-field="content"]');
    if (titleEl) item.title = titleEl.value.trim();
    if (contentEl) item.content = contentEl.value;
    if (!item.title && item.content.trim()) item.title = 'Без названия';
    item.updatedAt = new Date().toISOString();
    persist();
    editorDirty = false;
    updateEditorStats();
    if (showMessage) toast('Сценарий сохранён');
  }
  function updateEditorStats() {
    const content = document.querySelector('[data-field="content"]')?.value || '';
    const countEl = document.getElementById('editor-word-count');
    const timeEl = document.getElementById('editor-time');
    if (countEl) countEl.textContent = `${words(content)} слов`;
    if (timeEl) timeEl.textContent = `${minutes(content)} мин чтения`;
  }
  function downloadFile(filename, content, type = 'text/plain;charset=utf-8') {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function exportScript(scriptId) {
    const item = getScript(scriptId);
    if (!item) return;
    if (route === 'editor' && currentScriptId === scriptId) saveEditor(false);
    const freshItem = getScript(scriptId) || item;
    const safeName = (freshItem.title || 'scenario').replace(/[\\/:*?"<>|]+/g, '-').slice(0, 70);
    downloadFile(`${safeName}.txt`, freshItem.content || '', 'text/plain;charset=utf-8');
    toast('Текст экспортирован');
  }
  function backupAll() {
    const backup = { app: 'Teleprompter Pro', version: 1, exportedAt: new Date().toISOString(), scripts: data.scripts, settings: data.settings };
    downloadFile('teleprompter-pro-backup.json', JSON.stringify(backup, null, 2), 'application/json;charset=utf-8');
    toast('Резервная копия готова');
  }
  function askImport() { fileInput.value = ''; fileInput.click(); }
  async function importFile(file) {
    if (!file) return;
    try {
      const text = await file.text();
      if (file.name.toLowerCase().endsWith('.json') || file.type.includes('json')) {
        const parsed = JSON.parse(text);
        const incoming = Array.isArray(parsed) ? parsed : parsed.scripts;
        if (!Array.isArray(incoming)) throw new Error('В JSON не найден список сценариев.');
        let added = 0;
        for (const raw of incoming) {
          if (!raw || typeof raw.content !== 'string') continue;
          data.scripts.unshift({ id: id(), title: String(raw.title || 'Импортированный сценарий'), content: raw.content, favorite: Boolean(raw.favorite), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
          added++;
        }
        if (parsed.settings && !Array.isArray(parsed)) data.settings = { ...DEFAULTS, ...parsed.settings, remoteMap: { ...DEFAULTS.remoteMap, ...(parsed.settings.remoteMap || {}) } };
        persist(); setTheme(); render(); toast(`Импортировано сценариев: ${added}`);
      } else {
        const title = file.name.replace(/\.(txt|md)$/i, '') || 'Импортированный сценарий';
        const item = { id: id(), title, content: text, favorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
        data.scripts.unshift(item); persist(); render(); toast('Сценарий импортирован');
      }
    } catch (error) { toast(`Не удалось импортировать: ${error.message || 'неверный файл'}`); }
  }
  function card(item) {
    const count = words(item.content);
    const meta = data.settings.showCardMeta ? `<div class="script-meta"><span>${count} слов</span><span>${minutes(item.content)} мин чтения</span><span>${formatDate(item.updatedAt)}</span></div>` : '';
    const snippet = item.content.trim() ? escapeHtml(item.content.trim().slice(0, 150)) : 'Пока пустой сценарий';
    const density = data.settings.cardDensity === 'compact' ? ' compact' : '';
    return `<article class="script-card${density}" data-card-id="${escapeHtml(item.id)}">
      <div class="script-card-top"><h3>${escapeHtml(item.title || 'Без названия')}</h3><button class="mini-btn ${item.favorite ? 'active' : ''}" data-action="favorite" data-id="${escapeHtml(item.id)}" aria-label="${item.favorite ? 'Убрать из избранного' : 'В избранное'}">${ICONS.star}</button></div>
      <p class="script-snippet">${snippet}</p>${meta}
      <div class="script-actions"><div class="script-actions-left"><button class="mini-btn" data-action="edit" data-id="${escapeHtml(item.id)}" aria-label="Редактировать">${ICONS.edit}</button><button class="mini-btn" data-action="export-script" data-id="${escapeHtml(item.id)}" aria-label="Экспортировать">${ICONS.download}</button><button class="mini-btn" data-action="delete-script" data-id="${escapeHtml(item.id)}" aria-label="Удалить">${ICONS.trash}</button></div><div class="script-actions-right"><button class="primary-btn card-read" data-action="read" data-id="${escapeHtml(item.id)}">Открыть ${ICONS.play}</button></div></div>
    </article>`;
  }
  function emptyState(title, description, buttonLabel = 'Создать сценарий') {
    return `<div class="empty-state"><div class="empty-icon">${ICONS.file}</div><h3>${title}</h3><p>${description}</p><button class="primary-btn" data-action="create">${ICONS.plus}${buttonLabel}</button></div>`;
  }
  function topbar() {
    return `<header class="topbar"><div class="brand"><div class="brand-mark">${ICONS.logo}</div><div><div class="brand-name">TELEPROMPTER PRO</div><div class="brand-sub">QUIET STUDIO</div></div></div><div class="top-actions"><button class="icon-btn" data-action="open-settings" aria-label="Настройки">${ICONS.settings}</button></div></header>`;
  }
  function nav() {
    const links = [['home','Главная',ICONS.home],['scripts','Сценарии',ICONS.file],['favorites','Избранное',ICONS.star],['settings','Настройки',ICONS.settings]];
    return `<nav class="bottom-nav" aria-label="Основная навигация">${links.map(([key,label,icon]) => `<button class="nav-btn ${route === key ? 'active' : ''}" data-action="navigate" data-route="${key}">${icon}<span>${label}</span></button>`).join('')}</nav>`;
  }
  function homeView() {
    const recent = data.scripts.slice().sort((a,b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0,3);
    return `<main class="app-shell">${topbar()}<section class="hero"><div class="eyebrow">Твоя студия сценариев</div><h1>Говори уверенно.<br>Не теряй мысль.</h1><p>Храни тексты и выводи их на телесуфлёр — без лишних функций и отвлекающих деталей.</p></section>
      <section class="quick-card"><div class="quick-copy"><strong>Новый сценарий</strong><span>Создай текст или импортируй готовый файл.</span><div style="margin-top:14px"><button class="primary-btn" data-action="create">${ICONS.plus}Создать сценарий</button></div></div><div class="quick-icon">${ICONS.file}</div></section>
      <section class="section"><div class="section-head"><h2>Недавние сценарии</h2><button class="text-btn" data-action="navigate" data-route="scripts">Все сценарии →</button></div>${recent.length ? `<div class="script-grid">${recent.map(card).join('')}</div>` : emptyState('Здесь пока пусто','Создай первый сценарий — он появится здесь и будет доступен без интернета.')}</section>
      <section class="section"><div class="section-head"><h2>Коротко о приложении</h2></div><div class="settings-group"><div style="display:flex;gap:12px;align-items:flex-start"><div class="quick-icon" style="width:42px;height:42px;border-radius:14px">${ICONS.bluetooth}</div><div><h3>Работает с твоим телесуфлёром</h3><p class="settings-description" style="margin:5px 0 0">Вертикальный и горизонтальный экран, зеркальный текст и управление совместимым Bluetooth-пультом.</p></div></div></div></section>
      </main>${nav()}`;
  }
  function scriptsView(favoritesOnly = false) {
    const heading = favoritesOnly ? 'Избранное' : 'Сценарии';
    const list = (favoritesOnly ? data.scripts.filter(s => s.favorite) : data.scripts).slice().sort((a,b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    return `<main class="app-shell">${topbar()}<section class="page-head"><div class="page-head-copy"><div class="eyebrow">Библиотека</div><h1>${heading}</h1><p>${list.length} ${list.length === 1 ? 'сценарий' : 'сценариев'}</p></div><button class="icon-btn" data-action="create" aria-label="Создать сценарий">${ICONS.plus}</button></section>
      ${!favoritesOnly ? `<div class="search-wrap">${ICONS.search}<input class="search-input" type="search" placeholder="Найти сценарий" data-field="search" autocomplete="off"></div><div class="editor-actions" style="margin-bottom:15px"><button class="soft-btn" data-action="import">${ICONS.upload}Импорт</button><button class="soft-btn" data-action="backup">${ICONS.download}Резервная копия</button></div>` : ''}
      <div class="script-grid" id="script-grid">${list.length ? list.map(card).join('') : emptyState(favoritesOnly ? 'Нет избранных сценариев' : 'Сценариев пока нет', favoritesOnly ? 'Отмечай нужные тексты звёздочкой, чтобы быстро находить их.' : 'Создай новый сценарий или импортируй TXT, MD либо JSON-файл.')}</div>
      </main>${nav()}`;
  }
  function editorView() {
    const item = getScript(currentScriptId);
    if (!item) { route = 'scripts'; return scriptsView(); }
    return `<main class="app-shell"><header class="page-head"><button class="icon-btn back-btn" data-action="back-editor" aria-label="Назад">${ICONS.back}</button><div class="page-head-copy"><div class="eyebrow">Редактор</div><h1>Сценарий</h1></div><button class="icon-btn" data-action="favorite" data-id="${escapeHtml(item.id)}" aria-label="Избранное">${ICONS.star}</button></header>
      <div class="editor-layout"><input class="field-input editor-title" data-field="title" maxlength="120" placeholder="Название сценария" value="${escapeHtml(item.title)}"><textarea class="field-textarea" data-field="content" placeholder="Начни писать или вставь готовый текст…" spellcheck="true">${escapeHtml(item.content)}</textarea>
      <div class="editor-toolbar"><div class="editor-stats"><span id="editor-word-count">${words(item.content)} слов</span><span id="editor-time">${minutes(item.content)} мин чтения</span></div><span class="muted small" id="autosave-status">Автосохранение включено</span></div>
      <div class="editor-actions"><button class="primary-btn" data-action="read" data-id="${escapeHtml(item.id)}">${ICONS.play}Открыть телесуфлёр</button><button class="soft-btn" data-action="save-editor">Сохранить</button><button class="soft-btn" data-action="export-script" data-id="${escapeHtml(item.id)}">${ICONS.download}TXT</button></div>
      </div></main>`;
  }
  function selectSetting(field, value, options) {
    return `<select class="field-select" data-setting="${field}">${options.map(([v,label]) => `<option value="${v}" ${value === v ? 'selected' : ''}>${label}</option>`).join('')}</select>`;
  }
  function settingRow(label, help, control) {
    return `<div class="setting-row"><div class="setting-label"><strong>${label}</strong>${help ? `<span>${help}</span>` : ''}</div><div class="setting-control">${control}</div></div>`;
  }
  function settingsView() {
    const s = data.settings;
    const actions = [
      ['toggle','Пуск / пауза'], ['faster','Увеличить скорость'], ['slower','Уменьшить скорость'], ['rewind','Назад'], ['forward','Вперёд'], ['hide','Скрыть панель']
    ];
    return `<main class="app-shell">${topbar()}<section class="page-head"><div class="page-head-copy"><div class="eyebrow">Персонализация</div><h1>Настройки</h1><p>Только то, что действительно нужно.</p></div></section>
      <section class="settings-group"><h3>Внешний вид</h3><p class="settings-description">Спокойный интерфейс без лишних акцентов.</p>
        ${settingRow('Тема','Светлая, тёмная или полностью чёрная.',selectSetting('theme',s.theme,[['light','Светлая'],['dark','Тёмная'],['oled','OLED Black']]))}
        ${settingRow('Цвет акцента','Нейтральный цвет выбран по умолчанию.',selectSetting('accent',s.accent,[['neutral','Нейтральный'],['blue','Голубой'],['green','Зелёный'],['purple','Фиолетовый'],['orange','Оранжевый']]))}
        ${settingRow('Карточки сценариев','Компактные или более свободные.',selectSetting('cardDensity',s.cardDensity,[['comfortable','Свободные'],['compact','Компактные']]))}
        ${settingRow('Показывать статистику','Слова, время чтения и дату изменения.',`<input class="toggle" type="checkbox" data-setting="showCardMeta" ${s.showCardMeta ? 'checked' : ''} aria-label="Показывать статистику карточек">`)}
        ${settingRow('Уменьшить анимации','Для более спокойной работы.',`<input class="toggle" type="checkbox" data-setting="reducedMotion" ${s.reducedMotion ? 'checked' : ''} aria-label="Уменьшить анимации">`)}
      </section>
      <section class="settings-group"><h3>Телесуфлёр</h3><p class="settings-description">Основные параметры чтения. Их можно менять и во время прокрутки.</p>
        ${settingRow('Ориентация экрана','Автоматически или зафиксировать сторону.',selectSetting('orientation',s.orientation,[['auto','Автоматически'],['portrait','Вертикальная'],['landscape','Горизонтальная']]))}
        ${settingRow('Зеркальный текст','Отражение по горизонтали для зеркального телесуфлёра.',`<input class="toggle" type="checkbox" data-setting="mirror" ${s.mirror ? 'checked' : ''} aria-label="Зеркальный текст">`)}
        ${settingRow('Размер текста',`${s.readerFont} px`, `<input type="range" min="22" max="72" step="1" value="${s.readerFont}" data-setting="readerFont" aria-label="Размер текста">`)}
        ${settingRow('Ширина текстовой области',`${s.readerWidth}% ширины экрана`, `<input type="range" min="55" max="96" step="1" value="${s.readerWidth}" data-setting="readerWidth" aria-label="Ширина текста">`)}
        ${settingRow('Скорость прокрутки',`${s.speed} пикселей в секунду`, `<input type="range" min="10" max="140" step="1" value="${s.speed}" data-setting="speed" aria-label="Скорость прокрутки">`)}
      </section>
      <section class="settings-group"><h3>Bluetooth-пульт</h3><p class="settings-description">Приложение принимает клавиши, которые пульт передаёт Android как обычные нажатия. Совместимость зависит от модели пульта.</p>
        <div class="remote-row"><strong>Пуск / пауза</strong><span class="remote-key">${escapeHtml(Object.keys(s.remoteMap).find(code => s.remoteMap[code] === 'toggle') || 'Не назначено')}</span><button class="soft-btn" data-action="assign-remote" data-remote-action="toggle">Назначить</button></div>
        ${actions.slice(1).map(([key,label]) => `<div class="remote-row"><strong>${label}</strong><span class="remote-key">${escapeHtml(Object.keys(s.remoteMap).find(code => s.remoteMap[code] === key) || 'Не назначено')}</span><button class="soft-btn" data-action="assign-remote" data-remote-action="${key}">Назначить</button></div>`).join('')}
        <div class="editor-actions" style="margin-top:12px"><button class="soft-btn" data-action="test-remote">${ICONS.bluetooth}Проверить пульт</button><button class="soft-btn" data-action="reset-remote">Сбросить клавиши</button></div>
        <div class="inline-status" id="remote-status">${remoteTestActive ? 'Нажми любую кнопку на пульте…' : `Последний сигнал: ${escapeHtml(lastDetectedKey)}`}</div>
        ${waitingRemoteAction ? `<div class="inline-status">Нажми кнопку пульта для действия «${escapeHtml(actions.find(a => a[0] === waitingRemoteAction)?.[1] || waitingRemoteAction)}» или нажми «Отмена».</div><button class="text-btn" data-action="cancel-remote">Отмена</button>` : ''}
      </section>
      <section class="settings-group"><h3>Данные</h3><p class="settings-description">Все сценарии хранятся только на этом устройстве. Регистрация и сервер не нужны.</p>
        <div class="editor-actions"><button class="soft-btn" data-action="backup">${ICONS.download}Экспорт резервной копии</button><button class="soft-btn" data-action="import">${ICONS.upload}Импорт TXT / MD / JSON</button></div>
        <div class="inline-status">Сценариев сохранено: ${data.scripts.length}</div>
      </section>
      ${installPrompt ? `<section class="settings-group"><h3>Установка</h3><p class="settings-description">Установи приложение на главный экран Android.</p><button class="primary-btn" data-action="install-pwa">Установить приложение</button></section>` : ''}
      <p class="muted small" style="text-align:center;margin:22px 0 0">Teleprompter Pro · Quiet Studio · Версия 1.0.0</p>
      </main>${nav()}`;
  }
  function readerView(item) {
    const s = data.settings;
    return `<section class="reader-screen ${s.orientation === 'landscape' ? 'orientation-landscape' : s.orientation === 'portrait' ? 'orientation-portrait' : ''}" id="reader-screen" style="--reader-font:${s.readerFont}px;--reader-line:${s.readerLine};--reader-width:${s.readerWidth}%">
      <div class="reader-stage" id="reader-stage"><div class="reader-text" id="reader-text">${escapeHtml(item.content || 'В этом сценарии пока нет текста. Вернись в редактор и добавь его.')}</div></div>
      <div class="reader-controls visible" id="reader-controls">
        <div class="reader-top"><button class="reader-control-btn" data-action="exit-reader" aria-label="Закрыть">${ICONS.close}</button><div class="reader-title">${escapeHtml(item.title || 'Без названия')}</div><button class="reader-control-btn" data-action="toggle-mirror" aria-label="Зеркальный режим">${s.mirror ? 'Зеркало: вкл.' : 'Зеркало: выкл.'}</button></div>
        <div class="reader-bottom"><div class="reader-panel">
          <div class="reader-main-controls"><button class="reader-control-btn" data-action="rewind">Назад</button><button class="reader-play" data-action="toggle-reader" id="reader-play" aria-label="Пуск / пауза">${ICONS.play}</button><button class="reader-control-btn" data-action="forward">Вперёд</button></div>
          <div class="reader-range-row"><span>Медленнее</span><input id="reader-speed" type="range" min="10" max="140" step="1" value="${s.speed}" aria-label="Скорость прокрутки"><strong id="reader-speed-value">${s.speed}</strong></div>
          <div class="reader-tools"><button class="reader-control-btn" data-action="smaller-text">A−</button><button class="reader-control-btn" data-action="larger-text">A+</button><button class="reader-control-btn" data-action="toggle-mirror">Зеркало ${s.mirror ? 'вкл.' : 'выкл.'}</button><button class="reader-control-btn" data-action="toggle-fullscreen">${ICONS.expand}Экран</button></div>
          <div class="reader-hint">Нажми вне панели, чтобы скрыть элементы управления · Bluetooth-пульт поддерживается, если Android передаёт нажатия клавиш</div>
        </div></div>
      </div>
    </section>`;
  }
  function render() {
    setTheme();
    if (route === 'reader') {
      const item = getScript(currentScriptId);
      if (!item) { route = 'scripts'; return render(); }
      app.innerHTML = readerView(item);
      reader.active = true;
      reader.controlsVisible = true;
      reader.offset = 0;
      reader.playing = false;
      reader.lastFrame = 0;
      updateReaderLayout();
      updateReaderPlayButton();
      return;
    }
    reader.active = false;
    if (route === 'home') app.innerHTML = homeView();
    else if (route === 'scripts') app.innerHTML = scriptsView(false);
    else if (route === 'favorites') app.innerHTML = scriptsView(true);
    else if (route === 'editor') app.innerHTML = editorView();
    else if (route === 'settings') app.innerHTML = settingsView();
    else { route = 'home'; app.innerHTML = homeView(); }
  }

  function navigate(next) {
    if (route === 'editor') saveEditor(false);
    if (route === 'reader') stopReader();
    route = next;
    waitingRemoteAction = null;
    remoteTestActive = false;
    render();
  }
  function startReader(scriptId) {
    saveEditor(false);
    const item = getScript(scriptId);
    if (!item) return;
    reader.returnRoute = route;
    currentScriptId = scriptId;
    route = 'reader';
    render();
    if (!item.content.trim()) toast('Добавь текст в редакторе, чтобы начать прокрутку');
  }
  function openReaderMode() {
    const screen = document.getElementById('reader-screen');
    if (!screen) return;
    if (screen.requestFullscreen) screen.requestFullscreen().catch(() => {});
    applyOrientationLock();
    requestWakeLock();
  }
  async function applyOrientationLock() {
    const mode = data.settings.orientation;
    if (!screen.orientation) return;
    if (mode === 'auto') {
      try { screen.orientation.unlock?.(); } catch (_) {}
      return;
    }
    try {
      if (screen.orientation.lock) await screen.orientation.lock(mode);
      else toast('Ручная фиксация ориентации не поддерживается. Поверни смартфон.');
    } catch (_) {
      toast('Не удалось зафиксировать ориентацию. Поверни смартфон вручную.');
    }
  }
  async function requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !reader.wakeLock) reader.wakeLock = await navigator.wakeLock.request('screen');
    } catch (_) { /* Некоторые браузеры не предоставляют Wake Lock. */ }
  }
  async function releaseWakeLock() {
    try { if (reader.wakeLock) { await reader.wakeLock.release(); reader.wakeLock = null; } } catch (_) {}
  }
  function updateReaderLayout() {
    const screenEl = document.getElementById('reader-screen');
    const textEl = document.getElementById('reader-text');
    if (!screenEl || !textEl) return;
    const isLandscape = window.innerWidth > window.innerHeight;
    screenEl.classList.toggle('landscape', isLandscape);
    if (data.settings.orientation === 'auto') {
      screenEl.classList.toggle('orientation-landscape', isLandscape);
      screenEl.classList.toggle('orientation-portrait', !isLandscape);
    }
    const width = data.settings.readerWidth;
    textEl.style.width = `min(${width}vw, ${isLandscape ? 90 : 94}vw)`;
    const readableFont = isLandscape && window.innerHeight < 600 ? Math.min(data.settings.readerFont, window.innerHeight * .055) : data.settings.readerFont;
    textEl.style.fontSize = `${Math.round(readableFont)}px`;
    textEl.style.lineHeight = String(data.settings.readerLine);
    applyReaderTransform();
  }
  function applyReaderTransform() {
    const textEl = document.getElementById('reader-text');
    if (!textEl) return;
    textEl.style.transform = `translate(-50%, ${-reader.offset}px) scaleX(${data.settings.mirror ? -1 : 1})`;
  }
  function updateReaderPlayButton() {
    const btn = document.getElementById('reader-play');
    if (btn) btn.innerHTML = reader.playing ? ICONS.pause : ICONS.play;
  }
  function setReaderControls(visible, autoHide = false) {
    reader.controlsVisible = visible;
    const controls = document.getElementById('reader-controls');
    if (controls) controls.classList.toggle('visible', visible);
    const screenEl = document.getElementById('reader-screen');
    if (screenEl) screenEl.classList.toggle('controls-hidden', !visible);
    clearTimeout(reader.hideTimer);
    if (visible && autoHide && reader.playing) reader.hideTimer = setTimeout(() => setReaderControls(false), 3200);
  }
  function togglePlay() {
    if (!reader.active) return;
    if (reader.playing) {
      reader.playing = false;
      cancelAnimationFrame(reader.raf);
      reader.lastFrame = 0;
      updateReaderPlayButton();
      setReaderControls(true);
      releaseWakeLock();
    } else {
      const textEl = document.getElementById('reader-text');
      if (!textEl || !textEl.textContent.trim()) return;
      openReaderMode();
      reader.playing = true;
      reader.lastFrame = 0;
      reader.raf = requestAnimationFrame(scrollFrame);
      updateReaderPlayButton();
      requestWakeLock();
      setReaderControls(true, true);
    }
  }
  function scrollFrame(timestamp) {
    if (!reader.playing) return;
    if (!reader.lastFrame) reader.lastFrame = timestamp;
    const delta = Math.min(50, timestamp - reader.lastFrame);
    reader.lastFrame = timestamp;
    reader.offset += (data.settings.speed * delta) / 1000;
    applyReaderTransform();
    const stage = document.getElementById('reader-stage');
    const textEl = document.getElementById('reader-text');
    if (stage && textEl && reader.offset > stage.clientHeight * .42 + textEl.offsetHeight + stage.clientHeight * .15) {
      reader.playing = false;
      reader.lastFrame = 0;
      updateReaderPlayButton();
      setReaderControls(true);
      releaseWakeLock();
      toast('Сценарий закончился');
      return;
    }
    reader.raf = requestAnimationFrame(scrollFrame);
  }
  function stopReader() {
    reader.playing = false;
    reader.active = false;
    cancelAnimationFrame(reader.raf);
    clearTimeout(reader.hideTimer);
    releaseWakeLock();
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (_) {}
    try { screen.orientation?.unlock?.(); } catch (_) {}
  }
  function seekReader(amount) {
    const stage = document.getElementById('reader-stage');
    const jump = stage ? stage.clientHeight * .55 : window.innerHeight * .55;
    reader.offset = Math.max(0, reader.offset + amount * jump);
    applyReaderTransform();
  }
  function changeSpeed(delta) {
    data.settings.speed = Math.max(10, Math.min(140, Number(data.settings.speed) + delta));
    persist();
    const slider = document.getElementById('reader-speed');
    const value = document.getElementById('reader-speed-value');
    if (slider) slider.value = data.settings.speed;
    if (value) value.textContent = data.settings.speed;
  }
  function toggleMirror() {
    data.settings.mirror = !data.settings.mirror;
    persist();
    applyReaderTransform();
    const btns = document.querySelectorAll('[data-action="toggle-mirror"]');
    btns.forEach(btn => { btn.textContent = `Зеркало ${data.settings.mirror ? 'вкл.' : 'выкл.'}`; });
  }
  function readerAction(action) {
    switch (action) {
      case 'toggle': togglePlay(); break;
      case 'faster': changeSpeed(5); break;
      case 'slower': changeSpeed(-5); break;
      case 'rewind': seekReader(-1); break;
      case 'forward': seekReader(1); break;
      case 'hide': setReaderControls(false); break;
    }
  }
  function keyLabel(code, key) {
    if (key && key.length === 1) return `${key} (${code})`;
    return code || key || 'Неизвестная клавиша';
  }
  function handleKeydown(event) {
    const code = event.code || event.key;
    if (!code) return;
    if (waitingRemoteAction) {
      event.preventDefault();
      Object.keys(data.settings.remoteMap).forEach(existing => { if (data.settings.remoteMap[existing] === waitingRemoteAction) delete data.settings.remoteMap[existing]; });
      data.settings.remoteMap[code] = waitingRemoteAction;
      waitingRemoteAction = null;
      persist(); render(); toast(`Кнопка назначена: ${keyLabel(code, event.key)}`);
      return;
    }
    if (remoteTestActive) {
      event.preventDefault();
      lastDetectedKey = keyLabel(code, event.key);
      const status = document.getElementById('remote-status');
      if (status) status.textContent = `Получено нажатие: ${lastDetectedKey}`;
      return;
    }
    if (route !== 'reader') return;
    const target = event.target;
    if (target && ['INPUT','TEXTAREA','SELECT'].includes(target.tagName)) return;
    const action = data.settings.remoteMap[code] || data.settings.remoteMap[event.key];
    if (action) {
      event.preventDefault();
      readerAction(action);
      if (action !== 'hide') setReaderControls(true, true);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      const returnRoute = reader.returnRoute || 'scripts';
      stopReader(); route = returnRoute; render();
    }
  }

  app.addEventListener('click', event => {
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) {
      if (route === 'reader' && event.target.closest('#reader-stage')) {
        setReaderControls(!reader.controlsVisible, reader.playing);
      }
      return;
    }
    const action = actionEl.dataset.action;
    const itemId = actionEl.dataset.id;
    switch (action) {
      case 'navigate': navigate(actionEl.dataset.route); break;
      case 'open-settings': navigate('settings'); break;
      case 'create': createScript(); break;
      case 'edit': openEditor(itemId); break;
      case 'read': startReader(itemId); break;
      case 'favorite': {
        if (route === 'editor') saveEditor(false);
        const item = getScript(itemId || currentScriptId);
        if (item) { item.favorite = !item.favorite; persist(); render(); }
        break;
      }
      case 'delete-script': {
        const item = getScript(itemId);
        if (item && confirm(`Удалить сценарий «${item.title || 'Без названия'}»?`)) { data.scripts = data.scripts.filter(s => s.id !== itemId); persist(); render(); toast('Сценарий удалён'); }
        break;
      }
      case 'export-script': exportScript(itemId); break;
      case 'import': askImport(); break;
      case 'backup': backupAll(); break;
      case 'save-editor': saveEditor(true); break;
      case 'back-editor': navigate('scripts'); break;
      case 'exit-reader': {
        const returnRoute = reader.returnRoute || 'scripts';
        stopReader(); route = returnRoute; render(); break;
      }
      case 'toggle-reader': togglePlay(); break;
      case 'rewind': seekReader(-1); break;
      case 'forward': seekReader(1); break;
      case 'toggle-mirror': toggleMirror(); break;
      case 'toggle-fullscreen': {
        const screenEl = document.getElementById('reader-screen');
        if (document.fullscreenElement) document.exitFullscreen?.().catch?.(() => {});
        else screenEl?.requestFullscreen?.().catch(() => toast('Полноэкранный режим недоступен в этом браузере'));
        break;
      }
      case 'smaller-text': data.settings.readerFont = Math.max(22, data.settings.readerFont - 2); updateReaderLayout(); persist(); break;
      case 'larger-text': data.settings.readerFont = Math.min(72, data.settings.readerFont + 2); updateReaderLayout(); persist(); break;
      case 'assign-remote': waitingRemoteAction = actionEl.dataset.remoteAction; remoteTestActive = false; render(); toast('Нажми кнопку на Bluetooth-пульте или клавиатуре'); break;
      case 'cancel-remote': waitingRemoteAction = null; render(); break;
      case 'test-remote': remoteTestActive = !remoteTestActive; waitingRemoteAction = null; render(); toast(remoteTestActive ? 'Нажми кнопку на пульте' : 'Проверка завершена'); break;
      case 'reset-remote': data.settings.remoteMap = { ...DEFAULTS.remoteMap }; waitingRemoteAction = null; remoteTestActive = false; persist(); render(); toast('Назначения сброшены'); break;
      case 'install-pwa': installApp(); break;
    }
  });

  let editorSaveTimer = 0;
  app.addEventListener('input', event => {
    const field = event.target.dataset.field;
    if (field === 'title' || field === 'content') {
      editorDirty = true;
      const status = document.getElementById('autosave-status');
      if (status) status.textContent = 'Сохранение…';
      updateEditorStats();
      clearTimeout(editorSaveTimer);
      editorSaveTimer = setTimeout(() => { saveEditor(false); const s = document.getElementById('autosave-status'); if (s) s.textContent = 'Сохранено'; }, 450);
    }
    if (field === 'search') {
      const query = event.target.value.trim().toLocaleLowerCase('ru');
      const filtered = data.scripts.filter(item => `${item.title} ${item.content}`.toLocaleLowerCase('ru').includes(query)).sort((a,b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      const grid = document.getElementById('script-grid');
      if (grid) grid.innerHTML = filtered.length ? filtered.map(card).join('') : `<div class="empty-state"><div class="empty-icon">${ICONS.search}</div><h3>Ничего не найдено</h3><p>Попробуй изменить поисковый запрос.</p></div>`;
    }
    const setting = event.target.dataset.setting;
    if (event.target.id === 'reader-speed') {
      data.settings.speed = Number(event.target.value);
      persist();
      const valueEl = document.getElementById('reader-speed-value');
      if (valueEl) valueEl.textContent = data.settings.speed;
      return;
    }
    if (setting && event.target.type === 'range') {
      data.settings[setting] = Number(event.target.value);
      persist();
      const help = event.target.closest('.setting-row')?.querySelector('.setting-label span');
      if (help) help.textContent = setting === 'readerFont' ? `${data.settings.readerFont} px` : setting === 'readerWidth' ? `${data.settings.readerWidth}% ширины экрана` : `${data.settings.speed} пикселей в секунду`;
    }
  });

  app.addEventListener('change', event => {
    if (event.target.id === 'reader-speed') {
      data.settings.speed = Number(event.target.value);
      persist();
      const valueEl = document.getElementById('reader-speed-value');
      if (valueEl) valueEl.textContent = data.settings.speed;
      return;
    }
    const setting = event.target.dataset.setting;
    if (!setting) return;
    const value = event.target.type === 'checkbox' ? event.target.checked : (['readerFont','readerWidth','speed'].includes(setting) ? Number(event.target.value) : event.target.value);
    data.settings[setting] = value;
    persist();
    setTheme();
    if (route === 'settings') render();
    if (route === 'reader') {
      updateReaderLayout();
      if (setting === 'orientation') applyOrientationLock();
      if (setting === 'speed') {
        const slider = document.getElementById('reader-speed');
        const valueEl = document.getElementById('reader-speed-value');
        if (slider) slider.value = data.settings.speed;
        if (valueEl) valueEl.textContent = data.settings.speed;
      }
    }
  });

  fileInput.addEventListener('change', () => importFile(fileInput.files?.[0]));
  document.addEventListener('keydown', handleKeydown, true);
  window.addEventListener('resize', () => { if (route === 'reader') updateReaderLayout(); });
  window.addEventListener('orientationchange', () => { if (route === 'reader') setTimeout(updateReaderLayout, 100); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && reader.playing) requestWakeLock(); });
  document.addEventListener('fullscreenchange', () => { if (route === 'reader' && document.fullscreenElement) applyOrientationLock(); });
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; if (route === 'settings') render(); });

  async function installApp() {
    if (!installPrompt) { toast('Открой меню браузера и выбери «Установить приложение» или «Добавить на главный экран»'); return; }
    installPrompt.prompt();
    try { await installPrompt.userChoice; } catch (_) {}
    installPrompt = null;
    render();
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Service Worker не зарегистрирован:', error)));
  }

  render();
})();
