/**
 * Aplicación principal
 * @module app
 */

import { authService } from "./api/auth.js";
import { toast } from "./components/Toast.js";
import CONFIG from "./config.js";

class App {
  constructor() {
    this.isInitialized = false;
  }

  async init() {
    if (this.isInitialized) return;

    console.log(`🚀 ${CONFIG.APP.NAME} v${CONFIG.APP.VERSION}`);
    console.log("📍 API URL:", CONFIG.API.BASE_URL);

    try {
      this.showApp();
      this.loadTheme();
      await this.checkAuth();
      this.initNavbar();
      this.initFooter();

      this.isInitialized = true;
      console.log("✅ Aplicación inicializada correctamente");
      this.hideLoader();
    } catch (error) {
      console.error("❌ Error:", error);
      this.showError(error.message);
    }
  }

  showApp() {
    const app = document.getElementById("app");
    if (app) app.style.display = "flex";
  }

  hideLoader() {
    const loader = document.getElementById("app-loader");
    if (loader) loader.style.display = "none";
  }

  showError(message) {
    const loader = document.getElementById("app-loader");
    if (loader) {
      loader.innerHTML = `
        <div style="color: var(--error-color); text-align: center; padding: 20px;">
          <h2>❌ Error</h2>
          <p>${message}</p>
          <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 16px;">Reintentar</button>
        </div>
      `;
    }
  }

  loadTheme() {
    const savedTheme =
      localStorage.getItem(CONFIG.STORAGE.THEME) || CONFIG.APP.DEFAULT_THEME;
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  async checkAuth() {
    const isAuth = authService.isAuthenticated();
    const currentPath = window.location.pathname;
    const publicPages = ["/login.html", "/register.html", "/"];

    if (isAuth && publicPages.includes(currentPath)) {
      window.location.href = "/dashboard.html";
      return;
    }

    if (!isAuth && !publicPages.includes(currentPath)) {
      if (currentPath !== "/login.html" && currentPath !== "/") {
        window.location.href = "/login.html";
      }
      return;
    }

    if (isAuth) {
      try {
        await authService.getCurrentUser();
      } catch (error) {
        console.warn("Sesión expirada:", error);
        authService.logout();
      }
    }
  }

  initNavbar() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;

    const user = authService.user;
    const isAuth = authService.isAuthenticated();

    navbar.innerHTML = `
      <nav style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 24px;
        background: var(--bg-primary);
        border-bottom: 1px solid var(--border-color);
      ">
        <div style="display: flex; align-items: center; gap: 12px;">
          <a href="/" style="
            font-size: 20px;
            font-weight: 700;
            color: var(--primary-color);
            text-decoration: none;
          ">
            🏪 ${CONFIG.APP.NAME}
          </a>
        </div>
        <div style="display: flex; align-items: center; gap: 16px;">
          <button id="themeToggle" style="
            background: none;
            border: none;
            font-size: 20px;
            cursor: pointer;
          ">${document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙"}</button>
          ${
            isAuth
              ? `
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                background: var(--primary-color);
                color: white;
                font-weight: 600;
                font-size: 14px;
              ">${user?.name ? user.name.charAt(0).toUpperCase() : "👤"}</span>
              <span style="color: var(--text-secondary);">${user?.name || user?.email || "Usuario"}</span>
              <button id="logoutBtn" style="
                padding: 6px 12px;
                border: none;
                border-radius: 6px;
                background: var(--error-color);
                color: white;
                cursor: pointer;
                font-size: 14px;
              ">Cerrar Sesión</button>
            </div>
          `
              : `
            <a href="/login.html" class="btn btn-primary">Iniciar Sesión</a>
          `
          }
        </div>
      </nav>
    `;

    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => this.toggleTheme());
    }

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        if (confirm("¿Estás seguro de cerrar sesión?")) {
          authService.logout();
        }
      });
    }
  }

  initFooter() {
    const footer = document.getElementById("footer");
    if (!footer) return;

    footer.innerHTML = `
      <div style="
        padding: 16px 24px;
        border-top: 1px solid var(--border-color);
        text-align: center;
        color: var(--text-muted);
        font-size: 14px;
      ">
        <p style="margin: 0;">
          &copy; ${new Date().getFullYear()} ${CONFIG.APP.NAME}. Todos los derechos reservados.
          <span style="margin-left: 16px;">v${CONFIG.APP.VERSION}</span>
        </p>
      </div>
    `;
  }

  toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    html.setAttribute("data-theme", newTheme);
    localStorage.setItem(CONFIG.STORAGE.THEME, newTheme);

    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.textContent = newTheme === "dark" ? "☀️" : "🌙";
    }

    toast.show(`Tema cambiado a ${newTheme}`, "info", { duration: 2000 });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new App();
  app.init();
  window.app = app;
});

export default App;
