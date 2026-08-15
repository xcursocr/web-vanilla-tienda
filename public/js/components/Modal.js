/**
 * Componente Modal reutilizable
 * @module components/Modal
 */

class Modal {
  constructor(options = {}) {
    this.id = options.id || `modal-${Date.now()}`;
    this.title = options.title || "";
    this.content = options.content || "";
    this.buttons = options.buttons || [];
    this.size = options.size || "md";
    this.onOpen = options.onOpen || null;
    this.onClose = options.onClose || null;
    this.isOpen = false;
    this.element = null;
    this._resolvePromise = null;

    this._createModal();
  }

  _createModal() {
    if (document.getElementById(this.id)) {
      this.element = document.getElementById(this.id);
      return;
    }

    const modal = document.createElement("div");
    modal.id = this.id;
    modal.className = "modal-overlay";
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 9998;
      padding: 20px;
    `;

    const container = document.createElement("div");
    const sizes = { sm: "400px", md: "560px", lg: "720px", xl: "900px" };
    container.style.cssText = `
      background: var(--bg-primary, #ffffff);
      border-radius: 12px;
      max-width: ${sizes[this.size] || sizes.md};
      width: 100%;
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: modalSlideIn 0.3s ease;
    `;

    // Header
    const header = document.createElement("div");
    header.style.cssText = `
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 24px;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    `;

    const titleEl = document.createElement("h2");
    titleEl.textContent = this.title;
    titleEl.style.margin = "0";
    titleEl.style.fontSize = "1.25rem";
    header.appendChild(titleEl);

    const closeBtn = document.createElement("button");
    closeBtn.innerHTML = "×";
    closeBtn.style.cssText = `
      background: none;
      border: none;
      font-size: 28px;
      cursor: pointer;
      color: var(--text-secondary, #6b7280);
      padding: 0 8px;
      transition: color 0.2s ease;
    `;
    closeBtn.addEventListener("click", () => this.close());
    header.appendChild(closeBtn);
    container.appendChild(header);

    // Body
    const body = document.createElement("div");
    body.style.cssText = `
      padding: 24px;
      overflow-y: auto;
      flex: 1;
    `;

    if (typeof this.content === "string") {
      body.innerHTML = this.content;
    } else if (this.content instanceof HTMLElement) {
      body.appendChild(this.content);
    }
    container.appendChild(body);

    // Footer
    if (this.buttons.length > 0) {
      const footer = document.createElement("div");
      footer.style.cssText = `
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        padding: 16px 24px;
        border-top: 1px solid var(--border-color, #e5e7eb);
      `;

      this.buttons.forEach((btnConfig) => {
        const btn = document.createElement("button");
        btn.textContent = btnConfig.text;
        btn.style.cssText = `
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.2s ease;
          ${
            btnConfig.type === "primary"
              ? `
            background: var(--primary-color, #4f46e5);
            color: white;
          `
              : btnConfig.type === "danger"
                ? `
            background: var(--error-color, #ef4444);
            color: white;
          `
                : `
            background: var(--bg-secondary, #f3f4f6);
            color: var(--text-primary, #1f2937);
          `
          }
        `;

        if (btnConfig.onClick) {
          btn.addEventListener("click", async (e) => {
            await btnConfig.onClick(e, this);
          });
        }

        footer.appendChild(btn);
      });

      container.appendChild(footer);
    }

    modal.appendChild(container);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) this.close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen) this.close();
    });

    this._injectStyles();
    this.element = modal;
    document.body.appendChild(modal);
  }

  _injectStyles() {
    if (document.getElementById("modal-styles")) return;
    const styles = document.createElement("style");
    styles.id = "modal-styles";
    styles.textContent = `
      @keyframes modalSlideIn {
        from { transform: translateY(-20px) scale(0.95); opacity: 0; }
        to { transform: translateY(0) scale(1); opacity: 1; }
      }
    `;
    document.head.appendChild(styles);
  }

  open() {
    return new Promise((resolve) => {
      this.isOpen = true;
      this.element.style.display = "flex";
      document.body.style.overflow = "hidden";
      if (this.onOpen) this.onOpen(this);
      this._resolvePromise = resolve;
    });
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.element.style.display = "none";
    document.body.style.overflow = "";
    if (this.onClose) this.onClose(this);
    if (this._resolvePromise) {
      this._resolvePromise("closed");
      this._resolvePromise = null;
    }
  }

  destroy() {
    this.close();
    if (this.element && this.element.parentNode) {
      this.element.remove();
    }
  }

  setContent(content) {
    const body = this.element.querySelector(".modal-body");
    if (body) {
      body.innerHTML = "";
      if (typeof content === "string") {
        body.innerHTML = content;
      } else if (content instanceof HTMLElement) {
        body.appendChild(content);
      }
    }
  }

  setTitle(title) {
    this.title = title;
    const titleEl = this.element.querySelector(".modal-header h2");
    if (titleEl) titleEl.textContent = title;
  }
}

export { Modal };
