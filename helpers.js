// shared helpers — detection, logging, settings

const BuildEngine = (() => {
  const PREFIX = "[Build Engine]";


  const STORAGE_KEY = "build-engine-settings";

  const DEFAULT_SETTINGS = {
    enabled: true,
    showButton: true,
    autoSuggest: true,
    promptType: "build",           // build | debug | ui | prd | refactor
    improvementMode: "balanced",   // balanced | detailed | technical | production
    insertBehavior: "preview",     // preview | direct
    modelTarget: "chatgpt",        // chatgpt | claude | gemini
    enabledOnSite: true,
  };

  // load from localStorage first, then sync from chrome.storage
  let settings = loadFromLocalStorage();
  hydrateFromChromeStorage();

  function loadFromLocalStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch { /* ignore */ }
    return { ...DEFAULT_SETTINGS };
  }

  function saveToLocalStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch { /* ignore */ }
  }

  function hydrateFromChromeStorage() {
    if (typeof chrome === "undefined" || !chrome.storage?.local) return;
    try {
      chrome.storage.local.get(STORAGE_KEY, (result) => {
        if (chrome.runtime.lastError) return;
        if (result[STORAGE_KEY]) {
          settings = { ...DEFAULT_SETTINGS, ...result[STORAGE_KEY] };
          saveToLocalStorage(); // sync localStorage
        }
      });
    } catch { /* ignore */ }
  }

  function saveToChromeStorage() {
    if (typeof chrome === "undefined" || !chrome.storage?.local) return;
    try {
      chrome.storage.local.set({ [STORAGE_KEY]: settings });
    } catch { /* ignore */ }
  }

  function getSettings() {
    return { ...settings };
  }

  function updateSettings(changes) {
    settings = { ...settings, ...changes };
    saveToLocalStorage();
    saveToChromeStorage();
    log("Settings updated:", JSON.stringify(changes));
  }



  function log(message, ...args) {
    console.log(`${PREFIX} ${message}`, ...args);
  }

  function warn(message, ...args) {
    console.warn(`${PREFIX} ${message}`, ...args);
  }



  function findFirstMatch(selectors) {
    for (const selector of selectors) {
      try {
        const element = document.querySelector(selector);
        if (element) return element;
      } catch { /* skip invalid selectors */ }
    }
    return null;
  }

  function looksLikePromptInput(element) {
    if (!element) return false;
    if (!element.isConnected) return false;

    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;

    const style = window.getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden") return false;
    if (parseFloat(style.opacity) === 0) return false;

    return element.isContentEditable ||
      element.tagName === "TEXTAREA" ||
      (element.tagName === "INPUT" && element.type === "text");
  }

  function isOwnElement(element) {
    if (!element || !element.id) return false;
    return element.id.startsWith("build-engine-");
  }

  return {
    log,
    warn,
    findFirstMatch,
    looksLikePromptInput,
    isOwnElement,
    getSettings,
    updateSettings,
    DEFAULT_SETTINGS,
  };
})();
