chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "add-to-assistant",
    title: "Add text to NoteGenie",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "add-to-assistant") {
    const selectedText = info.selectionText;
    if (selectedText) {
      // Append to draft buffer
      chrome.storage.local.get(['draft', 'draftSource'], function (result) {
        let currentDraft = result.draft || "";
        const newDraft = currentDraft + (currentDraft ? "\n\n" : "") + selectedText;

        chrome.storage.local.set({ 'draft': newDraft, 'draftSource': tab.url }, function () {
          chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
              const toast = document.createElement('div');
              toast.textContent = "Text captured to NoteGenie! 📝";
              toast.style.cssText = "position:fixed;bottom:30px;right:30px;background:rgba(99,102,241,0.9);backdrop-filter:blur(10px);color:#fff;padding:14px 24px;border-radius:12px;font-family:system-ui,sans-serif;font-weight:500;font-size:14px;box-shadow:0 10px 25px rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.2);z-index:2147483647;transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);opacity:0;transform:translateY(20px) scale(0.95);pointer-events:none;";
              document.body.appendChild(toast);
              requestAnimationFrame(() => {
                toast.style.opacity = '1';
                toast.style.transform = 'translateY(0) scale(1)';
              });
              setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(10px) scale(0.95)';
                setTimeout(() => toast.remove(), 400);
              }, 2500);
            }
          }).catch(() => { });
          chrome.runtime.sendMessage({ action: "draft_updated" }).catch(() => { });
        });
      });
    }
  }
});
