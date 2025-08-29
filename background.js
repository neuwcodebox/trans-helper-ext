// Listen for the extension's icon to be clicked
chrome.action.onClicked.addListener((tab) => {
  // Execute the content script in the active tab
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['content.js']
  });
});
