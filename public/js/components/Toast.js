/**
 * Sistema de notificaciones Toast
 * @module components/Toast
 */

class ToastManager {
  constructor() {
    this.container = document.getElementById("toast-container");
    this.toasts = [];
    this.maxToasts = 5;
    this.duration = 5000;

    if (!this.container) {
      this.container = this._createContainer();
    }
  }

  _createContainer() {
    const container = document.createElement("div");
    container.id = "toast-container";
    container.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-width: 400px;
      width: 100%;
      pointer-events: none;
    `;
    document.body.appendChild(container);
    return container;
  }

  show(message, type = "info", options = {}) {
    const { duration = this.duration, dismissible = true } = options;

    if (this.toasts.length >= this.maxToasts) {
      const oldest = this.toasts.shift();
      oldest.remove();
    }

    const toast = document.createElement("div");
    const colors = {
      success: "#10b981",
      error: "#ef4444",
      warning: "#f59e0b",
      info: "#3b82f6",
    };
    const bgColor = colors[type] || colors.info;

    toast.style.cssText = `
      background: ${bgColor};
      color: ${type === "warning" ? "#1f2937" : "#ffffff"};
      padding: 16px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      display: flex;
      align-items: center;
      gap: 12px;
      animation: slideIn 0.3s ease;
      pointer-events: auto;
      cursor: default;
      border-left: 4px solid ${bgColor};
    `;

    const icons = {
      success: "✅",
      error: "❌",
      warning: "⚠️",
      info: "ℹ️",
    };

    const iconEl = document.createElement("span");
    iconEl.textContent = icons[type] || icons.info;
    iconEl.style.fontSize = "20px";
    toast.appendChild(iconEl);

    const content = document.createElement("div");
    content.style.flex = "1";
    const messageEl = document.createElement("p");
    messageEl.textContent = message;
    messageEl.style.margin = "0";
    messageEl.style.fontSize = "14px";
    content.appendChild(messageEl);
    toast.appendChild(content);

    if (dismissible) {
      const closeBtn = document.createElement("button");
      closeBtn.textContent = "×";
      closeBtn.style.cssText = `
        background: none;
        border: none;
        color: inherit;
        font-size: 20px;
        cursor: pointer;
        opacity: 0.7;
        padding: 0 4px;
        flex-shrink: 0;
      `;
      closeBtn.addEventListener("click", () => this.dismiss(toast));
      toast.appendChild(closeBtn);
    }

    this.container.appendChild(toast);
    this.toasts.push(toast);

    if (duration > 0) {
      toast._timeout = setTimeout(() => {
        this.dismiss(toast);
      }, duration);
    }

    this._injectStyles();
    return toast;
  }

  dismiss(toast) {
    if (!toast || !toast.parentNode) return;
    clearTimeout(toast._timeout);
    toast.style.animation = "slideOut 0.3s ease forwards";
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
        const index = this.toasts.indexOf(toast);
        if (index > -1) {
          this.toasts.splice(index, 1);
        }
      }
    }, 300);
  }

  _injectStyles() {
    if (document.getElementById("toast-styles")) return;
    const styles = document.createElement("style");
    styles.id = "toast-styles";
    styles.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
      }
    `;
    document.head.appendChild(styles);
  }
}

const toast = new ToastManager();

export { ToastManager, toast };
