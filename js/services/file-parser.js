window.StackMatch = window.StackMatch || {};
window.StackMatch.services = window.StackMatch.services || {};

(() => {
  const loadedScripts = new Map();

  function loadScriptOnce(src) {
    if (loadedScripts.has(src)) return loadedScripts.get(src);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Gagal memuat library: ${src}`));
      document.head.appendChild(script);
    });
    loadedScripts.set(src, promise);
    return promise;
  }

  async function extractTextFromImage(file, onProgress) {
    await loadScriptOnce("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
    if (!window.Tesseract?.createWorker) {
      throw new Error("Tesseract.js tidak tersedia.");
    }

    const worker = await window.Tesseract.createWorker("ind+eng", 1, {
      logger: (msg) => {
        if (msg.status === "recognizing text" && typeof msg.progress === "number") {
          onProgress?.(Math.round(msg.progress * 100));
        }
      },
    });

    try {
      const {
        data: { text },
      } = await worker.recognize(file);
      return String(text || "").replace(/\n{3,}/g, "\n\n").trim();
    } finally {
      await worker.terminate();
    }
  }

  async function parsePdfFile(file) {
    await loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
    const pdfjsLib = window.pdfjsLib;
    if (!pdfjsLib) {
      throw new Error("PDF.js tidak tersedia.");
    }
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pages = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const content = await page.getTextContent();
      const text = content.items.map((item) => item.str || "").join(" ");
      pages.push(text);
    }

    return pages.join("\n").replace(/\s+/g, " ").trim();
  }

  async function parseDocxFile(file) {
    await loadScriptOnce("https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js");
    if (!window.mammoth?.extractRawText) {
      throw new Error("Mammoth.js tidak tersedia.");
    }
    const arrayBuffer = await file.arrayBuffer();
    const result = await window.mammoth.extractRawText({ arrayBuffer });
    return String(result?.value || "").trim();
  }

  window.StackMatch.services.fileParser = {
    extractTextFromImage,
    parsePdfFile,
    parseDocxFile,
  };
})();
