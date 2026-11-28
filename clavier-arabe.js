(function (global) {
  const DEFAULT_ROWS = [
    ["ا", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض"],
    ["ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي", "ء", "آ"],
    ["أ", "إ", "ؤ", "ئ", "ة", "ى", "لا"]
  ];

  class ClavierArabe {
    constructor(options = {}) {
      this.options = Object.assign(
        {
          title: "Clavier arabe · لوحة المفاتيح العربية",
          spaceLabel: "مسافة",
          backspaceLabel: "مسح",
          rows: DEFAULT_ROWS,
          targetSelector: '[data-arabic-keyboard="true"]'
        },
        options
      );

      this.activeInput = null;
      this._buildDOM();
      this._bindGlobalListeners();
    }

    _isTargetInput(el) {
      if (!el || !(el instanceof Element)) return false;
      const matchesSelector = el.matches(this.options.targetSelector);
      const isTextField =
        (el.tagName === "INPUT" &&
          /^(text|search|url|tel)$/i.test(el.type || "text") &&
          !el.readOnly &&
          !el.disabled) ||
        (el.tagName === "TEXTAREA" && !el.readOnly && !el.disabled);
      return matchesSelector && isTextField;
    }

    _createKeyButton(char) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ca-key";
      btn.textContent = char;
      btn.addEventListener("mousedown", (e) => e.preventDefault());
      btn.addEventListener("click", () => this.insert(char));
      return btn;
    }

    _createBackspaceButton() {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ca-backspace";
      btn.setAttribute("aria-label", this.options.backspaceLabel);

      btn.innerHTML = `
        <span>${this.options.backspaceLabel}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"></path>
          <line x1="18" y1="9" x2="12" y2="15"></line>
          <line x1="12" y1="9" x2="18" y2="15"></line>
        </svg>
      `;

      btn.addEventListener("mousedown", (e) => e.preventDefault());
      btn.addEventListener("click", () => this.backspace());
      return btn;
    }

    _buildDOM() {
      this.panel = document.createElement("div");
      this.panel.className = "ca-panel";
      this.panel.setAttribute("dir", "rtl");
      this.panel.setAttribute("role", "dialog");
      this.panel.setAttribute("aria-label", this.options.title);
      this.panel.hidden = true;

      // Prevent clicking anywhere inside the keyboard from blurring the input
      this.panel.addEventListener("mousedown", (e) => {
        if (!e.target.closest(".ca-close")) {
          e.preventDefault();
        }
      });

      const header = document.createElement("div");
      header.className = "ca-header";

      const titleWrap = document.createElement("div");
      titleWrap.className = "ca-title";
      titleWrap.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="2" y="6" width="20" height="12" rx="2"></rect>
          <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"></path>
        </svg>
        <span>${this.options.title}</span>
      `;

      this.closeBtn = document.createElement("button");
      this.closeBtn.type = "button";
      this.closeBtn.className = "ca-close";
      this.closeBtn.setAttribute("aria-label", "Fermer");
      this.closeBtn.innerHTML = "&times;";
      this.closeBtn.addEventListener("click", () => this.hide());

      header.append(titleWrap, this.closeBtn);

      const rowsContainer = document.createElement("div");
      rowsContainer.className = "ca-rows";

      this.options.rows.forEach((rowChars, idx) => {
        const rowEl = document.createElement("div");
        rowEl.className = "ca-row";

        rowChars.forEach((char) => {
          rowEl.appendChild(this._createKeyButton(char));
        });

        // Put Space and Backspace at the end of the last row (left side in RTL)
        if (idx === this.options.rows.length - 1) {
          const spaceBtn = document.createElement("button");
          spaceBtn.type = "button";
          spaceBtn.className = "ca-space";
          spaceBtn.textContent = this.options.spaceLabel;
          spaceBtn.addEventListener("click", () => this.insert(" "));

          rowEl.append(spaceBtn, this._createBackspaceButton());
        }

        rowsContainer.appendChild(rowEl);
      });

      this.panel.append(header, rowsContainer);
      document.body.appendChild(this.panel);
    }

    _bindGlobalListeners() {
      // Show when focusing a target Arabic input; hide when focusing anything else
      document.addEventListener("focusin", (e) => {
        if (this._isTargetInput(e.target)) {
          this.activeInput = e.target;
          this.show();
        } else if (!this.panel.contains(e.target)) {
          this.activeInput = null;
          this.hide();
        }
      });

      // Hide when clicking outside both the active input and the keyboard
      document.addEventListener("pointerdown", (e) => {
        if (this.panel.hidden) return;
        const clickedInsidePanel = this.panel.contains(e.target);
        const clickedActiveInput = this.activeInput && this.activeInput.contains(e.target);
        const clickedAnotherTargetInput = this._isTargetInput(e.target);

        if (!clickedInsidePanel && !clickedActiveInput && !clickedAnotherTargetInput) {
          this.activeInput = null;
          this.hide();
        }
      });

      // Hide on Escape key
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !this.panel.hidden) {
          this.hide();
        }
      });
    }

    _emitInputEvents(input) {
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }

    show() {
      this.panel.hidden = false;
    }

    hide() {
      this.panel.hidden = true;
    }

    insert(text) {
      const el = this.activeInput;
      if (!el) return;

      const start = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
      const end = typeof el.selectionEnd === "number" ? el.selectionEnd : el.value.length;

      el.value = el.value.slice(0, start) + text + el.value.slice(end);
      const nextPos = start + text.length;

      el.focus();
      if (typeof el.setSelectionRange === "function") {
        el.setSelectionRange(nextPos, nextPos);
      }
      this._emitInputEvents(el);
    }

    backspace() {
      const el = this.activeInput;
      if (!el) return;

      const start = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
      const end = typeof el.selectionEnd === "number" ? el.selectionEnd : el.value.length;

      if (start !== end) {
        this.insert("");
        return;
      }
      if (start === 0) return;

      el.value = el.value.slice(0, start - 1) + el.value.slice(end);
      const nextPos = start - 1;

      el.focus();
      if (typeof el.setSelectionRange === "function") {
        el.setSelectionRange(nextPos, nextPos);
      }
      this._emitInputEvents(el);
    }
  }

  global.ClavierArabe = ClavierArabe;
})(window);