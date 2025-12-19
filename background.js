chrome.runtime.onInstalled.addListener(() => {
  console.log("Extensión de captura instalada correctamente");
});

// Inyectar content script en todas las pestañas
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete") {
    chrome.tabs.sendMessage(tabId, { action: "ping" }).catch(() => {
      // Si el mensaje falla, la página no está lista aún
    });
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "ping") {
    sendResponse({ status: "pong" });
  }
});
