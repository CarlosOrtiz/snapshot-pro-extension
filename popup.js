const statusEl = document.getElementById("status");

function showStatus(msg, type = "info") {
  statusEl.textContent = msg;
  statusEl.className = `status show ${type}`;
  setTimeout(() => statusEl.classList.remove("show"), 3000);
}

document.getElementById("selectionBtn").addEventListener("click", async () => {
  try {
    showStatus("Modo selección activado...", "info");
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    chrome.tabs.sendMessage(tab.id, { action: "startSelection" });
    window.close();
  } catch (err) {
    showStatus("Error: " + err.message, "error");
  }
});

document.getElementById("fullpageBtn").addEventListener("click", async () => {
  try {
    showStatus("Capturando página...", "info");
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    chrome.tabs.sendMessage(tab.id, { action: "captureFullPage" });
    window.close();
  } catch (err) {
    showStatus("Error: " + err.message, "error");
  }
});

document.getElementById("horizontalBtn").addEventListener("click", async () => {
  try {
    showStatus("Capturando horizontalmente...", "info");
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    chrome.tabs.sendMessage(tab.id, { action: "captureHorizontal" });
    window.close();
  } catch (err) {
    showStatus("Error: " + err.message, "error");
  }
});

document.getElementById("pdfBtn").addEventListener("click", async () => {
  try {
    showStatus("Generando PDF...", "info");
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    chrome.tabs.sendMessage(tab.id, { action: "downloadPDF" });
    window.close();
  } catch (err) {
    showStatus("Error: " + err.message, "error");
  }
});
