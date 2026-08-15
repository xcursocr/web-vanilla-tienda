/**
 * Cliente HTTP para comunicación con la API
 * @module api/client
 */

import CONFIG from "../config.js";

class ApiClient {
  constructor() {
    this.baseURL = CONFIG.API.BASE_URL;
    this.timeout = CONFIG.API.TIMEOUT;
    this.retryAttempts = CONFIG.API.RETRY_ATTEMPTS;
    this._token = null;
    this._projectId = null;
  }

  get token() {
    if (!this._token) {
      this._token = localStorage.getItem(CONFIG.STORAGE.TOKEN);
    }
    return this._token;
  }

  set token(token) {
    this._token = token;
    if (token) {
      localStorage.setItem(CONFIG.STORAGE.TOKEN, token);
    } else {
      localStorage.removeItem(CONFIG.STORAGE.TOKEN);
    }
  }

  get projectId() {
    if (!this._projectId) {
      this._projectId = localStorage.getItem(CONFIG.STORAGE.PROJECT_ID);
    }
    return this._projectId;
  }

  set projectId(projectId) {
    this._projectId = projectId;
    if (projectId) {
      localStorage.setItem(CONFIG.STORAGE.PROJECT_ID, projectId);
    } else {
      localStorage.removeItem(CONFIG.STORAGE.PROJECT_ID);
    }
  }

  async request(endpoint, options = {}) {
    const {
      method = "GET",
      headers = {},
      body = null,
      params = null,
      isFormData = false,
    } = options;

    let url = `${this.baseURL}${endpoint}`;
    if (params) {
      const searchParams = new URLSearchParams(params);
      url += `?${searchParams.toString()}`;
    }

    const requestHeaders = {
      Accept: "application/json",
      ...headers,
    };

    if (this.token) {
      requestHeaders["Authorization"] = `Bearer ${this.token}`;
    }

    if (this.projectId && !headers["X-Project-ID"]) {
      requestHeaders["X-Project-ID"] = this.projectId;
    }

    let requestBody = body;
    if (body && !isFormData) {
      requestHeaders["Content-Type"] = "application/json";
      requestBody = JSON.stringify(body);
    }

    const config = {
      method,
      headers: requestHeaders,
      body: requestBody,
    };

    if (isFormData) {
      delete requestHeaders["Content-Type"];
    }

    return this._fetchWithRetry(url, config);
  }

  async _fetchWithRetry(url, config, attempt = 1) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      return this._handleResponse(response);
    } catch (error) {
      if (error.name === "AbortError") {
        throw new Error("La solicitud ha excedido el tiempo de espera");
      }

      if (attempt < this.retryAttempts) {
        const delay = Math.pow(2, attempt) * 1000;
        await new Promise((resolve) => setTimeout(resolve, delay));
        return this._fetchWithRetry(url, config, attempt + 1);
      }

      throw error;
    }
  }

  async _handleResponse(response) {
    const contentType = response.headers.get("content-type");
    let data;

    if (contentType && contentType.includes("application/json")) {
      data = await response.json();
    } else if (contentType && contentType.includes("text/csv")) {
      data = await response.text();
    } else if (contentType && contentType.includes("application/pdf")) {
      data = await response.blob();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      const errorMessage =
        data?.message || data?.error || `Error ${response.status}`;

      if (response.status === 401) {
        this._handleUnauthorized();
      }

      throw new Error(errorMessage);
    }

    return {
      success: true,
      data,
      statusCode: response.status,
    };
  }

  _handleUnauthorized() {
    this.token = null;
    this.projectId = null;
    localStorage.removeItem(CONFIG.STORAGE.TOKEN);
    localStorage.removeItem(CONFIG.STORAGE.PROJECT_ID);
    localStorage.removeItem(CONFIG.STORAGE.USER);
    window.location.href = "/login.html";
  }

  async get(endpoint, params = {}, headers = {}) {
    return this.request(endpoint, { method: "GET", params, headers });
  }

  async post(endpoint, body = {}, headers = {}, isFormData = false) {
    return this.request(endpoint, {
      method: "POST",
      body,
      headers,
      isFormData,
    });
  }

  async put(endpoint, body = {}, headers = {}, isFormData = false) {
    return this.request(endpoint, { method: "PUT", body, headers, isFormData });
  }

  async patch(endpoint, body = {}, headers = {}, isFormData = false) {
    return this.request(endpoint, {
      method: "PATCH",
      body,
      headers,
      isFormData,
    });
  }

  async delete(endpoint, headers = {}) {
    return this.request(endpoint, { method: "DELETE", headers });
  }

  async uploadFile(endpoint, file, additionalData = {}) {
    const formData = new FormData();
    formData.append("file", file);

    Object.entries(additionalData).forEach(([key, value]) => {
      formData.append(key, value);
    });

    return this.post(endpoint, formData, {}, true);
  }
}

const apiClient = new ApiClient();

export { ApiClient, apiClient };
