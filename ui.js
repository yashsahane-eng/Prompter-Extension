/**
 * Build Engine — UI Module
 *
 * Features:
 *   - Suggestion button with prompt type selector
 *   - Preview panel with prompt score + Improve Again
 *   - Settings menu (gear icon)
 *   - Keyboard shortcut (Alt+I)
 */

const BuildEngineUI = (() => {
  const BUTTON_ID = "build-engine-suggestion-btn";
  const WRAPPER_ID = "build-engine-suggestion-wrapper";
  const PREVIEW_ID = "build-engine-preview-panel";
  const SETTINGS_ID = "build-engine-settings-menu";
  const TYPE_ID = "build-engine-type-selector";

  let dismissed = false;
  let activePromptBox = null;
  let savedOriginalPrompt = null;
  let isLoading = false;
  let keyboardListenerAttached = false;

  // ── Prompt type labels ────────────────────────────────────────
  const PROMPT_TYPES = {
    build:    "🏗 Build App",
    debug:    "🐛 Debug Code",
    ui:       "🎨 UI Generation",
    prd:      "📋 PRD Writing",
    refactor: "♻ Refactor",
  };

  // ── Suggestion button injection ───────────────────────────────

  function injectSuggestionButton(promptBox) {
    if (dismissed) return;
    if (document.getElementById(WRAPPER_ID)) return;

    activePromptBox = promptBox;

    const wrapper = document.createElement("div");
    wrapper.id = WRAPPER_ID;
    wrapper.className = "be-suggestion-wrapper";

    // Prompt type pill selector
    const typeSelector = buildTypeSelector();

    // Main button
    const button = document.createElement("button");
    button.id = BUTTON_ID;
    button.className = "be-suggestion-btn";
    button.type = "button";
    button.innerHTML = `<span class="be-sparkle">✨</span> Improve Prompt`;
    button.title = "Improve Prompt (Alt+I)";
    button.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      handleImproveClick();
    });

    // Settings gear
    const gearBtn = document.createElement("button");
    gearBtn.className = "be-gear-btn";
    gearBtn.type = "button";
    gearBtn.title = "Settings";
    gearBtn.textContent = "⚙";
    gearBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleSettingsMenu();
    });

    // Dismiss
    const dismissBtn = document.createElement("button");
    dismissBtn.className = "be-dismiss-btn";
    dismissBtn.type = "button";
    dismissBtn.title = "Dismiss";
    dismissBtn.textContent = "✕";
    dismissBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      dismiss();
    });

    wrapper.appendChild(typeSelector);
    wrapper.appendChild(button);
    wrapper.appendChild(gearBtn);
    wrapper.appendChild(dismissBtn);

    const anchor = findAnchorContainer(promptBox);
    if (anchor) {
      const pos = window.getComputedStyle(anchor).position;
      if (pos === "static") {
        anchor.style.position = "relative";
        anchor.dataset.bePositioned = "true";
      }
      anchor.appendChild(wrapper);
    } else {
      promptBox.parentElement.insertBefore(wrapper, promptBox);
    }

    // Attach keyboard shortcut
    attachKeyboardShortcut();

    BuildEngine.log("Suggestion ready ✓");
  }

  /**
   * Build the prompt type pill selector.
   */
  function buildTypeSelector() {
    const settings = BuildEngine.getSettings();

    const container = document.createElement("div");
    container.id = TYPE_ID;
    container.className = "be-type-selector";

    const current = PROMPT_TYPES[settings.promptType] || PROMPT_TYPES.build;

    container.innerHTML = `
      <button class="be-type-btn" type="button" title="Prompt type">${current}</button>
      <div class="be-type-dropdown">
        ${Object.entries(PROMPT_TYPES).map(([key, label]) =>
          `<button class="be-type-option ${key === settings.promptType ? "be-type-active" : ""}"
                  data-type="${key}" type="button">${label}</button>`
        ).join("")}
      </div>
    `;

    // Toggle dropdown
    const triggerBtn = container.querySelector(".be-type-btn");
    triggerBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      container.classList.toggle("be-type-open");
    });

    // Option selection
    container.addEventListener("click", (e) => {
      const opt = e.target.closest(".be-type-option");
      if (!opt) return;
      e.preventDefault();
      e.stopPropagation();

      const type = opt.dataset.type;
      BuildEngine.updateSettings({ promptType: type });
      triggerBtn.textContent = PROMPT_TYPES[type];

      // Update active state
      container.querySelectorAll(".be-type-option").forEach((o) =>
        o.classList.toggle("be-type-active", o.dataset.type === type)
      );
      container.classList.remove("be-type-open");
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
      if (!container.contains(e.target)) {
        container.classList.remove("be-type-open");
      }
    });

    return container;
  }

  function findAnchorContainer(promptBox) {
    const form = promptBox.closest("form");
    if (form) return form;
    let current = promptBox.parentElement;
    let levels = 0;
    while (current && levels < 6) {
      const rect = current.getBoundingClientRect();
      if (rect.width > 300 && rect.height < 400) return current;
      current = current.parentElement;
      levels++;
    }
    return null;
  }

  // ── Keyboard shortcut (Alt+I) ─────────────────────────────────

  function attachKeyboardShortcut() {
    if (keyboardListenerAttached) return;
    keyboardListenerAttached = true;

    document.addEventListener("keydown", (e) => {
      if (e.altKey && (e.key === "i" || e.key === "I")) {
        // Only fire if focused in the prompt area
        const active = document.activeElement;
        if (!active) return;

        const isInPrompt = active === activePromptBox ||
          (activePromptBox && activePromptBox.contains(active)) ||
          active.isContentEditable ||
          active.tagName === "TEXTAREA";

        if (isInPrompt) {
          e.preventDefault();
          e.stopPropagation();
          handleImproveClick();
        }
      }
    });

    BuildEngine.log("Keyboard shortcut registered: Alt+I");
  }

  // ── Async improve flow ────────────────────────────────────────

  async function handleImproveClick() {
    if (isLoading) return;
    if (!activePromptBox) {
      BuildEngine.warn("No active prompt box");
      return;
    }

    const currentText = getPromptText(activePromptBox);
    if (!currentText || currentText.trim().length < 3) {
      BuildEngine.warn("Prompt is empty");
      return;
    }

    if (savedOriginalPrompt === null) {
      savedOriginalPrompt = currentText.trim();
    }

    const settings = BuildEngine.getSettings();

    setButtonLoading(true);

    if (settings.insertBehavior === "preview") {
      showLoadingPanel(savedOriginalPrompt);
    }

    try {
      const data = await BuildEngineAPI.improve(currentText);

      if (settings.insertBehavior === "direct") {
        insertImprovedPrompt(data.improvedPrompt);
      } else {
        showPreviewPanel(savedOriginalPrompt, data.improvedPrompt);
      }
    } catch (error) {
      BuildEngine.warn("API failed:", error.message);
      try {
        BuildEngine.log("Falling back to local rewrite");
        const result = PromptRewriter.improve(currentText);

        if (settings.insertBehavior === "direct") {
          insertImprovedPrompt(result.improved);
        } else {
          showPreviewPanel(savedOriginalPrompt, result.improved, true);
        }
      } catch {
        showErrorPanel(savedOriginalPrompt, error.message);
      }
    } finally {
      setButtonLoading(false);
    }
  }

  async function handleImproveAgain(currentImproved) {
    if (isLoading) return;
    setButtonLoading(true);
    showLoadingPanel(savedOriginalPrompt || "");

    try {
      const data = await BuildEngineAPI.improve(currentImproved);
      showPreviewPanel(savedOriginalPrompt || currentImproved, data.improvedPrompt);
    } catch (error) {
      try {
        const result = PromptRewriter.improve(currentImproved);
        showPreviewPanel(savedOriginalPrompt || currentImproved, result.improved, true);
      } catch {
        showErrorPanel(savedOriginalPrompt || currentImproved, error.message);
      }
    } finally {
      setButtonLoading(false);
    }
  }

  function handleRestoreOriginal() {
    if (!activePromptBox || !savedOriginalPrompt) return;
    setPromptText(activePromptBox, savedOriginalPrompt);
    removePreviewPanel();
    savedOriginalPrompt = null;
    BuildEngine.log("Original prompt restored");
  }

  function setButtonLoading(loading) {
    isLoading = loading;
    const btn = document.getElementById(BUTTON_ID);
    if (!btn) return;
    if (loading) {
      btn.disabled = true;
      btn.classList.add("be-suggestion-btn-loading");
      btn.innerHTML = `<span class="be-spinner"></span> Improving...`;
    } else {
      btn.disabled = false;
      btn.classList.remove("be-suggestion-btn-loading");
      btn.innerHTML = `<span class="be-sparkle">✨</span> Improve Prompt`;
    }
  }

  // ── Text helpers ──────────────────────────────────────────────

  function getPromptText(el) {
    if (!el) return "";
    if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") return el.value || "";
    return el.innerText || "";
  }

  function setPromptText(element, text) {
    if (!element) return;
    if (element.tagName === "TEXTAREA" || element.tagName === "INPUT") {
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype, "value"
      )?.set || Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype, "value"
      )?.set;
      if (nativeSetter) nativeSetter.call(element, text);
      else element.value = text;
      element.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    element.focus();
    try {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(element);
      selection.removeAllRanges();
      selection.addRange(range);
      const inserted = document.execCommand("insertText", false, text);
      if (inserted) {
        element.dispatchEvent(new InputEvent("input", {
          bubbles: true, cancelable: true,
          inputType: "insertText", data: text,
        }));
        return;
      }
    } catch { /* fall through */ }
    element.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = text;
    element.appendChild(p);
    element.dispatchEvent(new InputEvent("input", {
      bubbles: true, cancelable: true,
      inputType: "insertText", data: text,
    }));
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // ── Prompt score rendering ────────────────────────────────────

  function buildScoreHtml(originalText) {
    const result = PromptScorer.score(originalText);
    const pct = (result.score / result.maxScore) * 100;

    let colorClass = "be-score-low";
    if (result.score >= 7) colorClass = "be-score-high";
    else if (result.score >= 4) colorClass = "be-score-mid";

    const missingHtml = result.missing.length > 0
      ? `<div class="be-score-missing">
           <span class="be-score-missing-label">Missing:</span>
           ${result.missing.map((m) => `<span class="be-score-tag">${escapeHtml(m)}</span>`).join("")}
         </div>`
      : `<div class="be-score-missing"><span class="be-score-missing-label">Looks comprehensive!</span></div>`;

    return `
      <div class="be-score-section">
        <div class="be-score-header">
          <span class="be-score-label">Prompt Quality</span>
          <span class="be-score-value ${colorClass}">${result.score}/${result.maxScore}</span>
        </div>
        <div class="be-score-bar">
          <div class="be-score-fill ${colorClass}" style="width: ${pct}%"></div>
        </div>
        ${missingHtml}
      </div>
    `;
  }

  // ── Panel rendering ───────────────────────────────────────────

  function showLoadingPanel(original) {
    removePreviewPanel();
    const panel = createPanel();
    panel.innerHTML = `
      <div class="be-preview-header">
        <span class="be-preview-title">✨ Improving Prompt</span>
        <button class="be-preview-close" type="button" title="Close">✕</button>
      </div>
      <div class="be-preview-section">
        <div class="be-preview-label">Your Prompt</div>
        <div class="be-preview-text be-preview-original">${escapeHtml(original)}</div>
      </div>
      ${buildScoreHtml(original)}
      <div class="be-loading-body">
        <div class="be-loading-spinner"></div>
        <div class="be-loading-text">Analyzing and improving your prompt...</div>
      </div>
    `;
    panel.addEventListener("click", (e) => {
      if (e.target.closest(".be-preview-close")) {
        e.preventDefault(); e.stopPropagation();
        removePreviewPanel();
      }
    });
    insertPanel(panel);
  }

  function showErrorPanel(original, errorMessage) {
    removePreviewPanel();
    const panel = createPanel();
    panel.innerHTML = `
      <div class="be-preview-header be-preview-header-error">
        <span class="be-preview-title">⚠ Improvement Failed</span>
        <button class="be-preview-close" type="button" title="Close">✕</button>
      </div>
      <div class="be-error-body">
        <div class="be-error-icon">⚠</div>
        <div class="be-error-message">${escapeHtml(errorMessage)}</div>
        <div class="be-error-hint">Check that the backend server is running, or try again.</div>
      </div>
      <div class="be-preview-actions">
        <button class="be-preview-btn be-preview-retry" type="button">🔄 Retry</button>
        <button class="be-preview-btn be-preview-cancel" type="button">Cancel</button>
      </div>
    `;
    panel.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest(".be-preview-close") || t.closest(".be-preview-cancel")) {
        e.preventDefault(); e.stopPropagation();
        removePreviewPanel();
      }
      if (t.closest(".be-preview-retry")) {
        e.preventDefault(); e.stopPropagation();
        handleImproveClick();
      }
    });
    insertPanel(panel);
  }

  function showPreviewPanel(original, improved, usedFallback = false) {
    removePreviewPanel();
    const panel = createPanel();

    const badge = usedFallback ? `<span class="be-fallback-badge">offline</span>` : "";

    panel.innerHTML = `
      <div class="be-preview-header">
        <span class="be-preview-title">✨ Improved Prompt ${badge}</span>
        <button class="be-preview-close" type="button" title="Close">✕</button>
      </div>
      ${buildScoreHtml(original)}
      <div class="be-preview-section">
        <div class="be-preview-label">Original</div>
        <div class="be-preview-text be-preview-original">${escapeHtml(original)}</div>
      </div>
      <div class="be-preview-section">
        <div class="be-preview-label be-preview-label-improved">Improved</div>
        <div class="be-preview-text be-preview-improved">${escapeHtml(improved)}</div>
      </div>
      <div class="be-preview-actions">
        <button class="be-preview-btn be-preview-insert" type="button">✓ Use This Prompt</button>
        <button class="be-preview-btn be-preview-again" type="button">🔄 Improve Again</button>
      </div>
      <div class="be-preview-actions be-preview-actions-secondary">
        <button class="be-preview-btn be-preview-restore" type="button">↩ Restore Original</button>
        <button class="be-preview-btn be-preview-cancel" type="button">Cancel</button>
      </div>
    `;

    panel.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest(".be-preview-close") || t.closest(".be-preview-cancel")) {
        e.preventDefault(); e.stopPropagation();
        removePreviewPanel();
      }
      if (t.closest(".be-preview-insert")) {
        e.preventDefault(); e.stopPropagation();
        insertImprovedPrompt(improved);
      }
      if (t.closest(".be-preview-again")) {
        e.preventDefault(); e.stopPropagation();
        handleImproveAgain(improved);
      }
      if (t.closest(".be-preview-restore")) {
        e.preventDefault(); e.stopPropagation();
        handleRestoreOriginal();
      }
    });
    insertPanel(panel);
  }

  function createPanel() {
    const panel = document.createElement("div");
    panel.id = PREVIEW_ID;
    panel.className = "be-preview-panel";
    return panel;
  }

  function insertPanel(panel) {
    const anchor = findAnchorContainer(activePromptBox);
    if (anchor) anchor.appendChild(panel);
    else if (activePromptBox?.parentElement) activePromptBox.parentElement.insertBefore(panel, activePromptBox);
    else document.body.appendChild(panel);
  }

  function insertImprovedPrompt(text) {
    if (!activePromptBox) return;
    setPromptText(activePromptBox, text);
    removePreviewPanel();
    savedOriginalPrompt = null;
    BuildEngine.log("Improved prompt inserted");
  }

  function removePreviewPanel() {
    const panel = document.getElementById(PREVIEW_ID);
    if (panel) panel.remove();
  }

  // ── Settings menu ─────────────────────────────────────────────

  function toggleSettingsMenu() {
    const existing = document.getElementById(SETTINGS_ID);
    if (existing) { existing.remove(); return; }

    const s = BuildEngine.getSettings();
    const menu = document.createElement("div");
    menu.id = SETTINGS_ID;
    menu.className = "be-settings-menu";

    const sel = (key, val) => s[key] === val ? "selected" : "";
    const chk = (key, val) => s[key] === val ? "checked" : "";

    menu.innerHTML = `
      <div class="be-settings-header">
        <span class="be-settings-title">⚙ Build Engine</span>
        <span class="be-settings-version">v0.4.0</span>
      </div>

      <div class="be-settings-group">
        <div class="be-settings-group-label">Behavior</div>
        <label class="be-settings-row">
          <span>Auto Suggest</span>
          <input type="checkbox" class="be-toggle" data-setting="autoSuggest" ${s.autoSuggest ? "checked" : ""}>
        </label>
        <label class="be-settings-row">
          <span>Enable On This Site</span>
          <input type="checkbox" class="be-toggle" data-setting="enabledOnSite" ${s.enabledOnSite ? "checked" : ""}>
        </label>
      </div>

      <div class="be-settings-group">
        <div class="be-settings-group-label">Improvement Mode</div>
        <div class="be-settings-row">
          <select class="be-select" data-setting="improvementMode">
            <option value="balanced" ${sel("improvementMode", "balanced")}>Balanced</option>
            <option value="detailed" ${sel("improvementMode", "detailed")}>More Detailed</option>
            <option value="technical" ${sel("improvementMode", "technical")}>More Technical</option>
            <option value="production" ${sel("improvementMode", "production")}>Production Ready</option>
          </select>
        </div>
      </div>

      <div class="be-settings-group">
        <div class="be-settings-group-label">Insert Behavior</div>
        <label class="be-settings-radio-row">
          <input type="radio" name="be-insert" class="be-radio" data-setting="insertBehavior" value="preview" ${chk("insertBehavior", "preview")}>
          <span>Preview Before Insert</span>
        </label>
        <label class="be-settings-radio-row">
          <input type="radio" name="be-insert" class="be-radio" data-setting="insertBehavior" value="direct" ${chk("insertBehavior", "direct")}>
          <span>Replace Original Directly</span>
        </label>
      </div>

      <div class="be-settings-group">
        <div class="be-settings-group-label">Model Target</div>
        <div class="be-settings-row">
          <select class="be-select" data-setting="modelTarget">
            <option value="chatgpt" ${sel("modelTarget", "chatgpt")}>ChatGPT</option>
            <option value="claude" ${sel("modelTarget", "claude")}>Claude</option>
            <option value="gemini" ${sel("modelTarget", "gemini")}>Gemini</option>
          </select>
        </div>
      </div>

      <div class="be-settings-group">
        <div class="be-settings-group-label">Shortcut</div>
        <div class="be-settings-row">
          <span>Improve Prompt</span>
          <kbd class="be-kbd">Alt + I</kbd>
        </div>
      </div>
    `;

    menu.addEventListener("change", (e) => {
      const el = e.target;
      const key = el.dataset.setting;
      if (!key) return;
      let value;
      if (el.type === "checkbox") value = el.checked;
      else if (el.type === "radio") value = el.value;
      else if (el.tagName === "SELECT") value = el.value;
      else return;
      BuildEngine.updateSettings({ [key]: value });
      if (window.__buildEngineOnSettingsChange) {
        window.__buildEngineOnSettingsChange(BuildEngine.getSettings());
      }
    });

    setTimeout(() => {
      const closeHandler = (e) => {
        if (!menu.contains(e.target) && !e.target.closest(".be-gear-btn")) {
          menu.remove();
          document.removeEventListener("click", closeHandler);
        }
      };
      document.addEventListener("click", closeHandler);
    }, 50);

    const wrapper = document.getElementById(WRAPPER_ID);
    if (wrapper) wrapper.appendChild(menu);
  }

  // ── Dismiss & cleanup ─────────────────────────────────────────

  function dismiss() {
    dismissed = true;
    removeSuggestionButton();
    removePreviewPanel();
    removeSettingsMenu();
    BuildEngine.log("Suggestion dismissed");
  }

  function removeSuggestionButton() {
    const wrapper = document.getElementById(WRAPPER_ID);
    if (!wrapper) return;
    const anchor = wrapper.parentElement;
    if (anchor && anchor.dataset.bePositioned === "true") {
      anchor.style.position = "";
      delete anchor.dataset.bePositioned;
    }
    wrapper.remove();
  }

  function removeSettingsMenu() {
    const menu = document.getElementById(SETTINGS_ID);
    if (menu) menu.remove();
  }

  function isVisible() {
    return !!document.getElementById(WRAPPER_ID);
  }

  // Expose handleImproveClick for keyboard shortcut from content.js
  return {
    injectSuggestionButton,
    removeSuggestionButton,
    removePreviewPanel,
    isVisible,
    triggerImprove: () => handleImproveClick(),
  };
})();
