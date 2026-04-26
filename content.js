// content script — detect prompt box and inject UI

(() => {

  let currentPromptBox = null;
  let observer = null;
  let scanScheduled = false;
  let highlightTimer = null;

  const DETECTED_ATTR = "data-build-engine-detected";

  const PROMPT_SELECTORS = [
    "#prompt-textarea",
    'div[contenteditable="true"][id="prompt-textarea"]',
    'textarea[data-id="root"]',
    'div.ProseMirror[contenteditable="true"]',
    'form textarea',
    'div[contenteditable="true"][role="textbox"]',
    'div[contenteditable="true"]',
  ];



  function scanForPromptBox() {

    const settings = BuildEngine.getSettings();
    if (!settings.enabled) return;

    const candidate = BuildEngine.findFirstMatch(PROMPT_SELECTORS);

    if (!candidate || !BuildEngine.looksLikePromptInput(candidate)) {
      if (currentPromptBox) handlePromptBoxLost();
      return;
    }


    if (candidate === currentPromptBox) {
      // re-inject if lost during rerender
      if (settings.showButton && !BuildEngineUI.isVisible()) {
        BuildEngine.log("UI lost during rerender — re-injecting");
        BuildEngineUI.injectSuggestionButton(candidate);
      }
      return;
    }


    if (candidate.hasAttribute(DETECTED_ATTR)) {
      currentPromptBox = candidate;
      return;
    }

    handlePromptBoxFound(candidate);
  }

  function handlePromptBoxFound(element) {
    if (currentPromptBox) handlePromptBoxLost();

    currentPromptBox = element;
    element.setAttribute(DETECTED_ATTR, "true");
    element.classList.add("build-engine-highlight");

    BuildEngine.log("Detected prompt input ✓");


    if (highlightTimer) clearTimeout(highlightTimer);
    highlightTimer = setTimeout(() => {
      element.classList.remove("build-engine-highlight");
      highlightTimer = null;
    }, 3000);


    const settings = BuildEngine.getSettings();
    if (settings.showButton) {
      BuildEngineUI.injectSuggestionButton(element);
    }
  }

  function handlePromptBoxLost() {
    if (!currentPromptBox) return;

    if (highlightTimer) {
      clearTimeout(highlightTimer);
      highlightTimer = null;
    }

    currentPromptBox.removeAttribute(DETECTED_ATTR);
    currentPromptBox.classList.remove("build-engine-highlight");

    BuildEngineUI.removeSuggestionButton();
    BuildEngineUI.removePreviewPanel();

    BuildEngine.log("Prompt input lost");
    currentPromptBox = null;
  }



  function scheduleScan() {
    if (scanScheduled) return;
    scanScheduled = true;

    requestAnimationFrame(() => {
      scanScheduled = false;
      scanForPromptBox();
    });
  }



  function startObserving() {
    if (observer) observer.disconnect();

    observer = new MutationObserver((mutations) => {
      // skip our own DOM changes
      const isOwnMutation = mutations.every((m) => {
        const target = m.target;
        if (target.id && target.id.startsWith("build-engine-")) return true;
        if (target.closest && target.closest("[id^='build-engine-']")) return true;
        return false;
      });

      if (!isOwnMutation) scheduleScan();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    BuildEngine.log("Observer started");
  }

  // handle SPA navigation

  function watchForNavigation() {
    let lastUrl = location.href;

    const handleNavigation = (source) => {
      if (location.href !== lastUrl) {
        lastUrl = location.href;
        BuildEngine.log(`Navigation detected (${source})`);

        if (currentPromptBox) handlePromptBoxLost();
        scheduleScan();
      }
    };

    window.addEventListener("popstate", () => handleNavigation("popstate"));

    const originalPushState = history.pushState;
    history.pushState = function (...args) {
      originalPushState.apply(this, args);
      handleNavigation("pushState");
    };

    const originalReplaceState = history.replaceState;
    history.replaceState = function (...args) {
      originalReplaceState.apply(this, args);
      handleNavigation("replaceState");
    };
  }

  // settings changed
  function handleSettingsChange(newSettings) {
    if (!newSettings.enabled) {

      if (currentPromptBox) handlePromptBoxLost();
    } else if (!newSettings.showButton) {

      BuildEngineUI.removeSuggestionButton();
      BuildEngineUI.removePreviewPanel();
    } else if (newSettings.showButton && currentPromptBox) {

      BuildEngineUI.injectSuggestionButton(currentPromptBox);
    }
  }


  window.__buildEngineOnSettingsChange = handleSettingsChange;



  function init() {
    const settings = BuildEngine.getSettings();

    if (!settings.enabled) {
      BuildEngine.log("Extension is disabled via settings");
      return;
    }

    BuildEngine.log("Initializing (v0.3.0 — MVP)");

    scanForPromptBox();
    startObserving();
    watchForNavigation();

    BuildEngine.log("Ready");
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
