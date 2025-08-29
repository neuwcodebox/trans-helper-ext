// Function to execute the content script.
function executeContentScript(tab) {
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['content.js']
  });
}

// Listener for the browser action (toolbar icon).
chrome.action.onClicked.addListener(executeContentScript);

// Listener for when the extension is first installed.
chrome.runtime.onInstalled.addListener(() => {
  // Create a context menu item.
  chrome.contextMenus.create({
    id: "run-trans-helper",
    title: "Convert inline <code> to plain text",
    contexts: ["page"]
  });
});

// Listener for clicks on the context menu item.
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "run-trans-helper") {
    executeContentScript(tab);
  }
});