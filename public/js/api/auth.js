/**
 * Módulo de autenticación
 * @module api/auth
 */

import CONFIG from "../config.js";
import { apiClient } from "./client.js";

class AuthService {
  constructor(client) {
    this.client = client;
    this._user = null;
  }

  get user() {
    if (!this._user) {
      const userData = localStorage.getItem(CONFIG.STORAGE.USER);
      if (userData) {
        try {
          this._user = JSON.parse(userData);
        } catch (e) {
          this._user = null;
        }
      }
    }
    return this._user;
  }

  set user(user) {
    this._user = user;
    if (user) {
      localStorage.setItem(CONFIG.STORAGE.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(CONFIG.STORAGE.USER);
    }
  }

  async login(projectId, email, password) {
    try {
      const response = await this.client.post(CONFIG.ENDPOINTS.LOGIN, {
        projectId,
        email,
        password,
      });

      if (response.success && response.data) {
        const { token, user } = response.data;
        this.client.token = token;
        this.client.projectId = projectId;
        this.user = user;
        return { success: true, user, token };
      }

      throw new Error("Respuesta inválida del servidor");
    } catch (error) {
      console.error("Error en login:", error);
      throw new Error(error.message || "Error al iniciar sesión");
    }
  }

  async logout() {
    this.client.token = null;
    this.client.projectId = null;
    this.user = null;
    localStorage.removeItem(CONFIG.STORAGE.TOKEN);
    localStorage.removeItem(CONFIG.STORAGE.PROJECT_ID);
    localStorage.removeItem(CONFIG.STORAGE.USER);
    window.location.href = "/login.html";
  }

  isAuthenticated() {
    return !!(this.client.token && this.user);
  }

  async getCurrentUser() {
    try {
      if (!this.client.token) {
        throw new Error("No hay sesión activa");
      }

      const response = await this.client.get(CONFIG.ENDPOINTS.ME);

      if (response.success && response.data) {
        const user = response.data.user || response.data;
        this.user = user;
        return user;
      }

      throw new Error("Error al obtener usuario");
    } catch (error) {
      console.error("Error al obtener usuario actual:", error);
      if (error.message.includes("401")) {
        this.logout();
      }
      throw error;
    }
  }

  hasRole(roles) {
    if (!this.user) return false;
    const userRole = this.user.role;
    const requiredRoles = Array.isArray(roles) ? roles : [roles];
    return requiredRoles.includes(userRole);
  }

  isAdmin() {
    return this.hasRole(["admin", "super_admin"]);
  }
}

const authService = new AuthService(apiClient);

export { AuthService, authService };
