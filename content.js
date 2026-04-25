/**
 * Build Engine — Content Script (Steps 1–6)
 * 
 * Detects the ChatGPT prompt input field using a MutationObserver.
 * Handles dynamic DOM changes, route navigations, and re-renders.
 * Step 6: Improved stability, settings integration, and rerender resilience.
 */

(() => {
  // ── State ────────────────────────────────────────────────────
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

  // ── Core detection ───────────────────────────────────────────

  function scanForPromptBox() {
    // Step 6: Check if extension is enabled
    const settings = BuildEngine.getSettings();
    if (!settings.enabled) return;

    const candidate = BuildEngine.findFirstMatch(PROMPT_SELECTORS);

    if (!candidate || !BuildEngine.looksLikePromptInput(candidate)) {
      if (currentPromptBox) handlePromptBoxLost();
      return;
    }

    // Already tracking this exact element — verify it's still valid.
    if (candidate === currentPromptBox) {
      // Step 6: Verify our UI is still attached (rerender resilience).
      if (settings.showButton && !BuildEngineUI.isVisible()) {
        BuildEngine.log("UI lost during rerender — re-injecting");
        BuildEngineUI.injectSuggestionButton(candidate);
      }
      return;
    }

    // Already tagged by a previous scan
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

    // Clear any previous highlight timer
    if (highlightTimer) clearTimeout(highlightTimer);
    highlightTimer = setTimeout(() => {
      element.classList.remove("build-engine-highlight");
      highlightTimer = null;
    }, 3000);

    // Inject UI if settings allow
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

  // ── Throttled scanning ───────────────────────────────────────

  function scheduleScan() {
    if (scanScheduled) return;
    scanScheduled = true;

    requestAnimationFrame(() => {
      scanScheduled = false;
      scanForPromptBox();
    });
  }

  // ── Observer setup ───────────────────────────────────────────

  function startObserving() {
    if (observer) observer.disconnect();

    observer = new MutationObserver((mutations) => {
      // Step 6: Skip mutations caused by our own elements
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

  // ── SPA navigation handling ──────────────────────────────────

  function watchForNavigation() {
    let lastUrl = location.href;

    const handleNavigation = (source) => {
      if (location.href !== lastUrl) {
        lastUrl = location.href;
        BuildEngine.log(`Navigation detected (${source})`);
        // On navigation, force a clean re-scan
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

  // ── Settings change handler ──────────────────────────────────

  /**
   * Called by the settings menu when user toggles settings.
   */
  function handleSettingsChange(newSettings) {
    if (!newSettings.enabled) {
      // Extension disabled — clean up everything
      if (currentPromptBox) handlePromptBoxLost();
    } else if (!newSettings.showButton) {
      // Button hidden but extension still active
      BuildEngineUI.removeSuggestionButton();
      BuildEngineUI.removePreviewPanel();
    } else if (newSettings.showButton && currentPromptBox) {
      // Button re-enabled — re-inject if we have a prompt box
      BuildEngineUI.injectSuggestionButton(currentPromptBox);
    }
  }

  // Expose for settings menu
  window.__buildEngineOnSettingsChange = handleSettingsChange;

  // ── Bootstrap ────────────────────────────────────────────────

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
