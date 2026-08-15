/**
 * Módulo CRUD para operaciones en tablas dinámicas
 * @module api/crud
 */

import CONFIG from "../config.js";
import { apiClient } from "./client.js";

class CrudService {
  constructor(client) {
    this.client = client;
  }

  _buildQueryParams(options = {}) {
    const params = {};

    if (options.select) {
      params.select = options.select;
    }

    if (options.filters) {
      Object.entries(options.filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          params[`filter[${key}]`] = value;
        }
      });
    }

    if (options.order) {
      params.order = options.order;
    }

    if (options.page) {
      params.page = options.page;
    }
    if (options.perPage) {
      params.perPage = options.perPage;
    }

    if (options.limit !== undefined) {
      params.limit = options.limit;
    }
    if (options.offset !== undefined) {
      params.offset = options.offset;
    }

    if (options.search) {
      params.search = options.search;
    }

    return params;
  }

  async list(table, options = {}) {
    try {
      const params = this._buildQueryParams(options);
      const endpoint = CONFIG.ENDPOINTS.CRUD(table);
      const response = await this.client.get(endpoint, params);

      if (response.success) {
        return {
          success: true,
          data: response.data.data || response.data || [],
          total: response.data.total || response.data.length || 0,
          page: response.data.page || options.page || 1,
          perPage: response.data.perPage || options.perPage || 10,
          totalPages: response.data.totalPages || 1,
        };
      }

      throw new Error("Error al obtener registros");
    } catch (error) {
      console.error(`Error al listar ${table}:`, error);
      throw error;
    }
  }

  async getById(table, id, select = "") {
    try {
      const params = select ? { select } : {};
      const endpoint = CONFIG.ENDPOINTS.CRUD_BY_ID(table, id);
      const response = await this.client.get(endpoint, params);

      if (response.success) {
        return response.data.data || response.data;
      }

      throw new Error("Registro no encontrado");
    } catch (error) {
      console.error(`Error al obtener ${table} ${id}:`, error);
      throw error;
    }
  }

  async create(table, data, isFormData = false) {
    try {
      const endpoint = CONFIG.ENDPOINTS.CRUD(table);
      const response = await this.client.post(endpoint, data, {}, isFormData);

      if (response.success) {
        return response.data.data || response.data;
      }

      throw new Error("Error al crear registro");
    } catch (error) {
      console.error(`Error al crear en ${table}:`, error);
      throw error;
    }
  }

  async update(table, id, data, isFormData = false) {
    try {
      const endpoint = CONFIG.ENDPOINTS.CRUD_BY_ID(table, id);
      const response = await this.client.put(endpoint, data, {}, isFormData);

      if (response.success) {
        return response.data.data || response.data;
      }

      throw new Error("Error al actualizar registro");
    } catch (error) {
      console.error(`Error al actualizar ${table} ${id}:`, error);
      throw error;
    }
  }

  async delete(table, id) {
    try {
      const endpoint = CONFIG.ENDPOINTS.CRUD_BY_ID(table, id);
      const response = await this.client.delete(endpoint);

      if (response.success) {
        return response.data.data || response.data;
      }

      throw new Error("Error al eliminar registro");
    } catch (error) {
      console.error(`Error al eliminar ${table} ${id}:`, error);
      throw error;
    }
  }

  async restore(table, id) {
    try {
      const endpoint = CONFIG.ENDPOINTS.RESTORE(table, id);
      const response = await this.client.post(endpoint);

      if (response.success) {
        return response.data.data || response.data;
      }

      throw new Error("Error al restaurar registro");
    } catch (error) {
      console.error(`Error al restaurar ${table} ${id}:`, error);
      throw error;
    }
  }

  async permanentDelete(table, id) {
    try {
      const endpoint = CONFIG.ENDPOINTS.PERMANENT_DELETE(table, id);
      const response = await this.client.delete(endpoint);

      if (response.success) {
        return response.data.data || response.data;
      }

      throw new Error("Error al eliminar permanentemente");
    } catch (error) {
      console.error(`Error al eliminar permanentemente ${table} ${id}:`, error);
      throw error;
    }
  }

  async createWithFile(table, data, file, fileField = "file") {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    if (file) {
      formData.append(fileField, file);
    }

    return this.create(table, formData, true);
  }

  async updateWithFile(table, id, data, file = null, fileField = "file") {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    if (file) {
      formData.append(fileField, file);
    }

    return this.update(table, id, formData, true);
  }
}

const crudService = new CrudService(apiClient);

export { CrudService, crudService };
