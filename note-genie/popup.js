document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const appLayout = document.getElementById('appLayout');
  const collapseBtn = document.getElementById('collapseBtn');
  const expandBtn = document.getElementById('expandBtn');

  const folderList = document.getElementById('folderList');
  const addFolderBtn = document.getElementById('addFolderBtn');
  const activePageTitle = document.getElementById('activePageTitle');
  const lastUpdatedDisplay = document.getElementById('lastUpdated');
  const pageContent = document.getElementById('pageContent');
  const summaryContent = document.getElementById('summaryContent');
  const translationContent = document.getElementById('translationContent');
  const tabSummary = document.getElementById('tabSummary');
  const tabTranslation = document.getElementById('tabTranslation');

  const vResizer = document.getElementById('vResizer');
  const aiPane = document.getElementById('aiPane');
  const notesPane = document.getElementById('notesPane');
  const minimizeAiBtn = document.getElementById('minimizeAiBtn');

  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const settingsToggle = document.getElementById('settingsToggle');
  const apiKeySection = document.getElementById('apiKeySection');
  const apiKeyInput = document.getElementById('apiKey');
  const saveApiKeyBtn = document.getElementById('saveApiKey');

  const draftSection = document.getElementById('draftSection');
  const draftText = document.getElementById('draftText');
  const clearDraftBtn = document.getElementById('clearDraftBtn');
  const commitDraftBtn = document.getElementById('commitDraftBtn');
  const folderSelect = document.getElementById('folderSelect');
  const pageSelect = document.getElementById('pageSelect');

  const summarizeBtn = document.getElementById('summarizeBtn');
  const translateBtn = document.getElementById('translateBtn');
  const loading = document.getElementById('loading');

  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalInput = document.getElementById('modalInput');
  const modalConfirm = document.getElementById('modalConfirm');
  const modalCancel = document.getElementById('modalCancel');

  const icons = {
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    collapse: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
    expand: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="15" y1="3" x2="15" y2="21"/></svg>',
    edit: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    settings: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    minimize: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    maximize: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
    folder: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:-2px"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    file: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:-2px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>'
  };

  // Assign static UI icons
  addFolderBtn.innerHTML = icons.plus;
  collapseBtn.innerHTML = icons.collapse;
  expandBtn.innerHTML = icons.expand;
  settingsToggle.innerHTML = icons.settings;
  minimizeAiBtn.innerHTML = icons.minimize;

  // State
  let notebook = [];
  let activePageId = null;
  let activeFolderId = null;
  let modalContext = { type: null, folderId: null, itemId: null };
  let currentSummary = "";
  let sidebarWidth = 200;

  // 1. INITIALIZATION
  chrome.storage.local.get(['notebook', 'activePageId', 'activeFolderId', 'apiKey', 'sidebarWidth', 'sidebarCollapsed', 'theme'], (result) => {
    if (result.apiKey) apiKeyInput.value = result.apiKey;

    if (result.theme === 'dark') {
      document.body.classList.add('dark-theme');
      themeToggleBtn.innerHTML = icons.sun;
    } else {
      themeToggleBtn.innerHTML = icons.moon;
    }

    notebook = result.notebook || [
      { id: 'f_main', name: 'Work', pages: [{ id: 'p_main', name: 'Meeting Notes', content: '', lastUpdated: Date.now() }] }
    ];
    activeFolderId = result.activeFolderId || notebook[0].id;
    activePageId = result.activePageId || notebook[0].pages[0].id;

    sidebarWidth = result.sidebarWidth || 200;
    if (!result.sidebarCollapsed) {
      appLayout.style.gridTemplateColumns = `${sidebarWidth}px 4px 1fr`;
    } else {
      appLayout.classList.add('sidebar-collapsed');
      expandBtn.classList.remove('hidden');
    }

    renderNotebook();
    loadActivePage();
    checkDraft();
    updateSelectors();
  });

  // 2. UTILS
  function formatDate(timestamp) {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const mins = date.getMinutes().toString().padStart(2, '0');
    return `Last updated on ${month} ${day}, ${year} ${hours}:${mins} hrs`;
  }

  // 3. RENDERING
  function renderNotebook() {
    folderList.innerHTML = '';
    notebook.forEach(folder => {
      const folderDiv = document.createElement('div');
      folderDiv.className = 'folder-item';

      const folderRow = document.createElement('div');
      folderRow.className = 'folder-name-row';
      folderRow.innerHTML = `
        <span>${icons.folder} ${folder.name}</span>
        <div class="item-actions">
          <span class="rename-btn icon-btn" title="Rename Folder">${icons.edit}</span>
          <span class="delete-folder-btn icon-btn delete-btn" title="Delete Folder">${icons.trash}</span>
          <span class="add-page-btn icon-btn" title="Add Page">${icons.plus}</span>
        </div>
      `;

      folderRow.querySelector('.rename-btn').onclick = (e) => { e.stopPropagation(); showModal('rename-folder', folder.id); };
      folderRow.querySelector('.delete-folder-btn').onclick = (e) => { e.stopPropagation(); deleteFolder(folder.id); };
      folderRow.querySelector('.add-page-btn').onclick = (e) => { e.stopPropagation(); showModal('page', folder.id); };

      folderDiv.appendChild(folderRow);

      const pageListDiv = document.createElement('div');
      pageListDiv.className = 'page-list';
      folder.pages.forEach(page => {
        const pageDiv = document.createElement('div');
        pageDiv.className = `page-item ${page.id === activePageId ? 'active' : ''}`;
        pageDiv.innerHTML = `
          <span>${icons.file} ${page.name}</span>
          <div class="item-actions">
            <span class="rename-page-btn icon-btn" title="Rename Page">${icons.edit}</span>
            <span class="delete-page-btn icon-btn delete-btn" title="Delete Page">${icons.trash}</span>
          </div>
        `;

        pageDiv.querySelector('.rename-page-btn').onclick = (e) => { e.stopPropagation(); showModal('rename-page', folder.id, page.id); };
        pageDiv.querySelector('.delete-page-btn').onclick = (e) => { e.stopPropagation(); deletePage(folder.id, page.id); };
        pageDiv.onclick = () => selectPage(folder.id, page.id);
        pageListDiv.appendChild(pageDiv);
      });

      folderDiv.appendChild(pageListDiv);
      folderList.appendChild(folderDiv);
    });
  }

  function loadActivePage() {
    const folder = notebook.find(f => f.id === activeFolderId);
    if (!folder) {
      clearWorkspace();
      return;
    }
    const page = folder.pages.find(p => p.id === activePageId);
    if (!page) {
      clearWorkspace();
      return;
    }

    activePageTitle.textContent = page.name;
    lastUpdatedDisplay.textContent = formatDate(page.lastUpdated);
    pageContent.value = page.content;
    pageContent.disabled = false;

    // reset AI view state
    summaryContent.innerHTML = parseMarkdown(page.summary || "*No summary generated yet. Click 'Generate Summary' to start.*");
    translationContent.innerHTML = parseMarkdown(page.translation || "*No translation generated yet. Click 'Translate to French' after summarizing.*");
    currentSummary = page.summary || "";

    if (page.summary) {
      tabTranslation.disabled = false;
      translateBtn.classList.remove('hidden');
    } else {
      translateBtn.classList.add('hidden');
      tabTranslation.disabled = true;
    }
    switchAiTab('summary');
  }

  function clearWorkspace() {
    activePageTitle.textContent = "Select a Page";
    lastUpdatedDisplay.textContent = "";
    pageContent.value = "";
    pageContent.disabled = true;
  }

  function updateSelectors() {
    folderSelect.innerHTML = '<option value="">Select Folder</option>';
    notebook.forEach(f => {
      const opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = f.name;
      folderSelect.appendChild(opt);
    });

    folderSelect.onchange = () => {
      const folder = notebook.find(f => f.id === folderSelect.value);
      pageSelect.innerHTML = '<option value="">Select Page</option>';
      if (folder) {
        folder.pages.forEach(p => {
          const opt = document.createElement('option');
          opt.value = p.id;
          opt.textContent = p.name;
          pageSelect.appendChild(opt);
        });
      }
    };
  }

  function selectPage(folderId, pageId) {
    activeFolderId = folderId;
    activePageId = pageId;
    renderNotebook();
    loadActivePage();
    saveData();
  }

  function saveData() {
    chrome.storage.local.set({ notebook, activePageId, activeFolderId, sidebarWidth, sidebarCollapsed: appLayout.classList.contains('sidebar-collapsed') });
  }

  // 4. DELETE OPERATIONS
  function deleteFolder(folderId) {
    if (confirm("Are you sure you want to delete this folder and ALL its pages?")) {
      notebook = notebook.filter(f => f.id !== folderId);
      if (activeFolderId === folderId) {
        activeFolderId = notebook.length > 0 ? notebook[0].id : null;
        activePageId = (activeFolderId && notebook[0].pages.length > 0) ? notebook[0].pages[0].id : null;
      }
      renderNotebook();
      loadActivePage();
      updateSelectors();
      saveData();
    }
  }

  function deletePage(folderId, pageId) {
    if (confirm("Are you sure you want to delete this page?")) {
      const folder = notebook.find(f => f.id === folderId);
      if (folder) {
        folder.pages = folder.pages.filter(p => p.id !== pageId);
        if (activePageId === pageId) {
          activePageId = folder.pages.length > 0 ? folder.pages[0].id : null;
        }
      }
      renderNotebook();
      loadActivePage();
      updateSelectors();
      saveData();
    }
  }

  // 5. RESIZER & COLLAPSE
  // --- Vertical Resizer ---
  vResizer.addEventListener('mousedown', (e) => {
    e.preventDefault();
    document.addEventListener('mousemove', handleVResize);
    document.addEventListener('mouseup', stopVResize);
    aiPane.style.transition = 'none';
  });

  function handleVResize(e) {
    const minHeight = 60;
    const maxHeight = window.innerHeight - 150;
    const newHeight = window.innerHeight - e.clientY - 40; // account for footer
    if (newHeight >= minHeight && newHeight <= maxHeight) {
      aiPane.style.height = `${newHeight}px`;
    }
  }

  function stopVResize() {
    document.removeEventListener('mousemove', handleVResize);
    document.removeEventListener('mouseup', stopVResize);
    aiPane.style.transition = 'height 0.2s ease';
  }

  let isAiPaneMinimized = false;
  let previousAiPaneHeight = 250;

  function toggleAiPane() {
    if (!isAiPaneMinimized) {
      previousAiPaneHeight = aiPane.clientHeight > 60 ? aiPane.clientHeight : 250;
      aiPane.style.minHeight = '40px';
      aiPane.style.height = '40px';
      minimizeAiBtn.innerHTML = icons.maximize;
      minimizeAiBtn.title = "Maximize AI Pane";
    } else {
      aiPane.style.minHeight = '60px';
      aiPane.style.height = `${previousAiPaneHeight}px`;
      minimizeAiBtn.innerHTML = icons.minimize;
      minimizeAiBtn.title = "Minimize AI Pane";
    }
    isAiPaneMinimized = !isAiPaneMinimized;
  }

  minimizeAiBtn.onclick = () => toggleAiPane();

  // --- AI Tabs ---
  function switchAiTab(tab) {
    if (tab === 'summary') {
      tabSummary.classList.add('active');
      tabTranslation.classList.remove('active');
      summaryContent.classList.remove('hidden');
      translationContent.classList.add('hidden');
      summarizeBtn.classList.remove('hidden');
      if (currentSummary) translateBtn.classList.remove('hidden');
    } else {
      tabTranslation.classList.add('active');
      tabSummary.classList.remove('active');
      translationContent.classList.remove('hidden');
      summaryContent.classList.add('hidden');
      summarizeBtn.classList.add('hidden');
      translateBtn.classList.add('hidden');
    }
  }
  tabSummary.onclick = () => switchAiTab('summary');
  tabTranslation.onclick = () => switchAiTab('translation');

  collapseBtn.onclick = () => {
    appLayout.classList.add('sidebar-collapsed');
    appLayout.style.gridTemplateColumns = '0px 0px 1fr';
    expandBtn.classList.remove('hidden');
    saveData();
  };
  expandBtn.onclick = () => {
    appLayout.classList.remove('sidebar-collapsed');
    appLayout.style.gridTemplateColumns = `${sidebarWidth}px 4px 1fr`;
    expandBtn.classList.add('hidden');
    saveData();
  };

  // 6. MODALS
  function showModal(type, folderId = null, itemId = null) {
    modalContext = { type, folderId, itemId };
    modalInput.value = '';
    if (type === 'folder') modalTitle.textContent = 'Create New Folder';
    else if (type === 'page') modalTitle.textContent = 'Create New Page';
    else if (type === 'rename-folder') { modalTitle.textContent = 'Rename Folder'; modalInput.value = notebook.find(f => f.id === folderId).name; }
    else if (type === 'rename-page') { modalTitle.textContent = 'Rename Page'; modalInput.value = notebook.find(f => f.id === folderId).pages.find(p => p.id === itemId).name; }

    modalOverlay.classList.remove('hidden');
    modalInput.focus();
    modalInput.select();
  }

  modalConfirm.onclick = () => {
    const name = modalInput.value.trim();
    if (!name) return;

    if (modalContext.type === 'folder') {
      notebook.push({ id: 'f_' + Date.now(), name, pages: [] });
    } else if (modalContext.type === 'page') {
      const folder = notebook.find(f => f.id === modalContext.folderId);
      const newPage = { id: 'p_' + Date.now(), name, content: '', lastUpdated: Date.now() };
      folder.pages.push(newPage);
      activeFolderId = folder.id;
      activePageId = newPage.id;
    } else if (modalContext.type === 'rename-folder') {
      notebook.find(f => f.id === modalContext.folderId).name = name;
    } else if (modalContext.type === 'rename-page') {
      const page = notebook.find(f => f.id === modalContext.folderId).pages.find(p => p.id === modalContext.itemId);
      page.name = name;
      if (page.id === activePageId) activePageTitle.textContent = name;
    }

    renderNotebook();
    updateSelectors();
    saveData();
    if (modalContext.type === 'page') loadActivePage();
    modalOverlay.classList.add('hidden');
  };

  modalCancel.onclick = () => modalOverlay.classList.add('hidden');
  addFolderBtn.onclick = () => showModal('folder');

  themeToggleBtn.onclick = () => {
    const isDark = document.body.classList.toggle('dark-theme');
    themeToggleBtn.innerHTML = isDark ? icons.sun : icons.moon;
    chrome.storage.local.set({ theme: isDark ? 'dark' : 'light' });
  };

  // 7. DRAFT & EDITOR
  function checkDraft() {
    chrome.storage.local.get(['draft', 'draftSource'], (result) => {
      draftText.value = result.draft || "";
      draftText.dataset.source = result.draftSource || "";
      result.draft ? draftSection.classList.remove('hidden') : draftSection.classList.add('hidden');
    });
  }

  chrome.runtime.onMessage.addListener((msg) => { if (msg.action === 'draft_updated') checkDraft(); });
  clearDraftBtn.onclick = () => { chrome.storage.local.set({ draft: '', draftSource: '' }, checkDraft); };

  commitDraftBtn.onclick = () => {
    const targetFolderId = folderSelect.value;
    const targetPageId = pageSelect.value;
    if (!targetFolderId || !targetPageId) return alert("Select destination");

    const page = notebook.find(f => f.id === targetFolderId).pages.find(p => p.id === targetPageId);
    if (page) {
      let contentToAdd = draftText.value;
      const sourceUrl = draftText.dataset.source;
      if (sourceUrl && !page.content.includes(sourceUrl)) {
        contentToAdd += `\n\nSource: ${sourceUrl}`;
      }

      page.content += (page.content ? "\n\n" : "") + contentToAdd;
      page.lastUpdated = Date.now();
      chrome.storage.local.set({ draft: '', draftSource: '' }, () => {
        checkDraft();
        if (activePageId === targetPageId) loadActivePage();
        saveData();
      });
    }
  };

  pageContent.addEventListener('input', () => {
    const folder = notebook.find(f => f.id === activeFolderId);
    const page = folder ? folder.pages.find(p => p.id === activePageId) : null;
    if (page) {
      page.content = pageContent.value;
      page.lastUpdated = Date.now();
      lastUpdatedDisplay.textContent = formatDate(page.lastUpdated);
      saveData();
    }
  });

  // 8. AI TOOLS
  settingsToggle.onclick = () => apiKeySection.classList.toggle('hidden');
  saveApiKeyBtn.onclick = () => { chrome.storage.local.set({ 'apiKey': apiKeyInput.value.trim() }, () => apiKeySection.classList.add('hidden')); };

  async function callGemini(prompt) {
    const result = await chrome.storage.local.get(['apiKey']);
    if (!result.apiKey) throw new Error("Missing API Key");
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite-preview:generateContent?key=${result.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await response.json();
    if (data.error) {
      throw new Error(data.error.message || "Google API Error");
    }
    if (!data.candidates || data.candidates.length === 0) {
      throw new Error("No response generated by the model. It might be blocked by safety settings.");
    }
    return data.candidates[0].content.parts[0].text;
  }

  function parseMarkdown(md) {
    if (!md) return "";
    md = md.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    md = md.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    md = md.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    md = md.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    md = md.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    md = md.replace(/\*(.*?)\*/g, '<em>$1</em>');

    let html = [];
    let inList = false;
    md.split('\n').forEach(line => {
      if (line.match(/^[\*\-] (.*)/)) {
        if (!inList) { html.push('<ul>'); inList = true; }
        html.push('<li>' + line.replace(/^[\*\-] (.*)/, '$1') + '</li>');
      } else {
        if (inList) { html.push('</ul>'); inList = false; }
        // check if empty
        if (line.trim() === '') { html.push('<br>'); }
        else if (!line.startsWith('<h')) { html.push('<p>' + line + '</p>'); }
        else { html.push(line); }
      }
    });
    if (inList) { html.push('</ul>'); }
    return html.join('').replace(/<br><br>/g, '<br>');
  }

  summarizeBtn.onclick = async () => {
    const text = pageContent.value.trim();
    if (!text) return;
    loading.classList.remove('hidden');
    try {
      currentSummary = await callGemini(`Summarize the following text comprehensively. Use markdown bullet points and headings where appropriate:\n\n${text}`);

      const folder = notebook.find(f => f.id === activeFolderId);
      if (folder) {
        const page = folder.pages.find(p => p.id === activePageId);
        if (page) {
          page.summary = currentSummary;
          saveData();
        }
      }

      summaryContent.innerHTML = parseMarkdown(currentSummary);
      tabTranslation.disabled = false;
      translateBtn.classList.remove('hidden');
      switchAiTab('summary');
      if (aiPane.clientHeight < 100) toggleAiPane();
    } catch (e) { alert("Error: " + e.message); } finally { loading.classList.add('hidden'); }
  };

  translateBtn.onclick = async () => {
    loading.classList.remove('hidden');
    try {
      const translation = await callGemini(`Translate this to French natively, maintain markdown formatting exactly:\n\n${currentSummary}`);

      const folder = notebook.find(f => f.id === activeFolderId);
      if (folder) {
        const page = folder.pages.find(p => p.id === activePageId);
        if (page) {
          page.translation = translation;
          saveData();
        }
      }

      translationContent.innerHTML = parseMarkdown(translation);
      switchAiTab('translation');
    } catch (e) { alert("Error: " + e.message); } finally { loading.classList.add('hidden'); }
  };

});
