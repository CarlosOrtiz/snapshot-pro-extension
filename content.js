let selectionActive = false;
let startX, startY;
const selectionBox = document.createElement("div");

selectionBox.style.cssText = `
    position: fixed;
    border: 2px dashed #667eea;
    background: rgba(102, 126, 234, 0.1);
    display: none;
    z-index: 10000;
    cursor: crosshair;
`;
document.body.appendChild(selectionBox);

function startSelection() {
  selectionActive = true;
  document.body.style.cursor = "crosshair";

  document.addEventListener("mousedown", onMouseDown);
  document.addEventListener("mousemove", onMouseMove);
  document.addEventListener("mouseup", onMouseUp);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cancelSelection();
  });
}

function onMouseDown(e) {
  if (!selectionActive) return;
  startX = e.clientX;
  startY = e.clientY;
  selectionBox.style.display = "block";
}

function onMouseMove(e) {
  if (!selectionActive || selectionBox.style.display === "none") return;

  const currentX = e.clientX;
  const currentY = e.clientY;

  const width = Math.abs(currentX - startX);
  const height = Math.abs(currentY - startY);
  const left = Math.min(currentX, startX);
  const top = Math.min(currentY, startY);

  selectionBox.style.left = left + "px";
  selectionBox.style.top = top + "px";
  selectionBox.style.width = width + "px";
  selectionBox.style.height = height + "px";
}

async function onMouseUp(e) {
  if (!selectionActive) return;

  const currentX = e.clientX;
  const currentY = e.clientY;

  const left = Math.min(currentX, startX);
  const top = Math.min(currentY, startY);
  const width = Math.abs(currentX - startX);
  const height = Math.abs(currentY - startY);

  if (width > 10 && height > 10) {
    await captureRegion(left, top, width, height);
  }

  cancelSelection();
}

function cancelSelection() {
  selectionActive = false;
  document.body.style.cursor = "auto";
  selectionBox.style.display = "none";

  document.removeEventListener("mousedown", onMouseDown);
  document.removeEventListener("mousemove", onMouseMove);
  document.removeEventListener("mouseup", onMouseUp);
}

async function captureRegion(left, top, width, height) {
  try {
    const canvas = await html2canvas(document.body, {
      x: left,
      y: top,
      width: width,
      height: height,
      scale: 2,
    });
    downloadImage(canvas, "captura-seleccion");
  } catch (err) {
    console.error("Error capturando región:", err);
  }
}

async function captureFullPage() {
  try {
    const canvas = await html2canvas(document.body, {
      scale: 2,
      allowTaint: true,
      useCORS: true,
    });
    downloadImage(canvas, "captura-completa");
  } catch (err) {
    console.error("Error capturando página:", err);
  }
}

async function captureHorizontal() {
  try {
    const width = document.documentElement.scrollWidth;
    const height = window.innerHeight;

    const canvas = await html2canvas(document.body, {
      width: width,
      height: height,
      scale: 2,
      allowTaint: true,
      useCORS: true,
    });
    downloadImage(canvas, "captura-horizontal");
  } catch (err) {
    console.error("Error capturando horizontalmente:", err);
  }
}

async function downloadPDF() {
  try {
    const element = document.body;
    const opt = {
      margin: 10,
      filename: "pagina-" + new Date().toISOString().split("T")[0] + ".pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, allowTaint: true, useCORS: true },
      jsPDF: { orientation: "portrait", unit: "mm", format: "a4" },
    };
    html2pdf().set(opt).save();
  } catch (err) {
    console.error("Error generando PDF:", err);
  }
}

// Inyectar librerías necesarias
function injectLibraries() {
  const script1 = document.createElement("script");
  script1.src =
    "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
  document.head.appendChild(script1);

  const script2 = document.createElement("script");
  script2.src =
    "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
  document.head.appendChild(script2);
}

injectLibraries();

// Escuchar mensajes
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "startSelection") {
    startSelection();
    sendResponse({ status: "ok" });
  } else if (request.action === "captureFullPage") {
    captureFullPage();
    sendResponse({ status: "ok" });
  } else if (request.action === "captureHorizontal") {
    captureHorizontal();
    sendResponse({ status: "ok" });
  } else if (request.action === "downloadPDF") {
    downloadPDF();
    sendResponse({ status: "ok" });
  }
});

function downloadImage(canvas, name) {
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = name + "-" + new Date().getTime() + ".png";
  link.click();
}
