// BattleReady — Service Worker (MV3)
// Handles: side panel setup, keyboard shortcuts, badge updates, first-install seeding

chrome.runtime.onInstalled.addListener(async (details) => {
  // Set side panel behavior — open on action click
  await chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });

  if (details.reason === 'install') {
    // Seed data will be loaded by the store on first open
    // Set badge to indicate cards are available
    const result = await chrome.storage.local.get('initialized');
    if (!result.initialized) {
      chrome.action.setBadgeText({ text: 'NEW' });
      chrome.action.setBadgeBackgroundColor({ color: '#6366f1' });
    }
  }
});

// Clear badge when side panel is opened
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'sidepanel-opened') {
    chrome.action.setBadgeText({ text: '' });
    sendResponse({ ok: true });
  }
  if (message.type === 'get-card-count') {
    chrome.storage.local.get('cards', (result) => {
      const count = result.cards?.length ?? 0;
      sendResponse({ count });
    });
    return true; // async response
  }
});

// Ensure side panel behavior is set on startup
chrome.runtime.onStartup.addListener(async () => {
  await chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
});
