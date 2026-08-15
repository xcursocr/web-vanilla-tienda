/**
 * Router simple para SPA
 * @module router
 */

import { authService } from "./api/auth.js";

class Router {
  constructor() {
    this.routes = [];
    this.currentRoute = null;
    this.container = document.getElementById("page-content");
  }

  addRoute(path, handler, options = {}) {
    this.routes.push({
      path,
      handler,
      requiresAuth: options.requiresAuth !== false,
      roles: options.roles || [],
      title: options.title || "Mi Tienda",
    });
  }

  init() {
    window.addEventListener("popstate", () => {
      this.navigate(window.location.pathname, false);
    });

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;

      const href = link.getAttribute("href");
      if (
        href &&
        href.startsWith("/") &&
        !href.startsWith("//") &&
        !href.startsWith("http")
      ) {
        e.preventDefault();
        this.navigate(href);
      }
    });

    this.navigate(window.location.pathname, false);
  }

  async navigate(path, pushState = true) {
    path = path.split("?")[0] || "/";

    let route = this.routes.find((r) => r.path === path);

    if (!route) {
      for (const r of this.routes) {
        const pattern = r.path.replace(/:\w+/g, "([^/]+)");
        const regex = new RegExp(`^${pattern}$`);
        if (regex.test(path)) {
          route = r;
          break;
        }
      }
    }

    if (!route) {
      this.renderNotFound();
      return;
    }

    if (route.requiresAuth && !authService.isAuthenticated()) {
      window.location.href = "/login.html";
      return;
    }

    if (route.roles.length > 0 && !authService.hasRole(route.roles)) {
      this.renderForbidden();
      return;
    }

    if (pushState) {
      window.history.pushState({}, "", path);
    }

    this.currentRoute = route;
    await this.renderPage(route, path);
  }

  async renderPage(route, path) {
    if (!this.container) return;

    this.container.innerHTML = `
      <div style="text-align: center; padding: 40px;">
        <div class="spinner" style="margin: 0 auto;"></div>
        <p style="margin-top: 16px; color: var(--text-secondary);">Cargando...</p>
      </div>
    `;

    try {
      const result = await route.handler(path, this.container);
      if (typeof result === "string") {
        this.container.innerHTML = result;
      }
      document.title = `${route.title || "Mi Tienda"} - Mi Tienda`;
      window.scrollTo(0, 0);
    } catch (error) {
      console.error("Error:", error);
      this.renderError(error);
    }
  }

  renderNotFound() {
    if (!this.container) return;
    this.container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px;">
        <h1 style="font-size: 4rem; color: var(--text-muted);">404</h1>
        <h2>Página no encontrada</h2>
        <p style="color: var(--text-secondary);">La página que buscas no existe.</p>
        <a href="/" class="btn btn-primary" style="margin-top: 16px;">Volver al Inicio</a>
      </div>
    `;
  }

  renderForbidden() {
    if (!this.container) return;
    this.container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px;">
        <h1 style="font-size: 4rem; color: var(--error-color);">403</h1>
        <h2>Acceso denegado</h2>
        <p style="color: var(--text-secondary);">No tienes permisos para ver esta página.</p>
        <a href="/" class="btn btn-primary" style="margin-top: 16px;">Volver al Inicio</a>
      </div>
    `;
  }

  renderError(error) {
    if (!this.container) return;
    this.container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px;">
        <h1 style="font-size: 3rem;">⚠️ Error</h1>
        <h2>Algo salió mal</h2>
        <p style="color: var(--error-color);">${error.message || "Error desconocido"}</p>
        <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 16px;">Recargar</button>
      </div>
    `;
  }

  getRouteParams(path, routePath) {
    const params = {};
    const pathParts = path.split("/");
    const routeParts = routePath.split("/");

    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(":")) {
        const key = routeParts[i].slice(1);
        params[key] = pathParts[i] || null;
      }
    }

    return params;
  }
}

const router = new Router();
export default router;
