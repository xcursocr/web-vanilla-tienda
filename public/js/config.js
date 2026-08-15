/**
 * Archivo de configuración central
 * @module config
 */

const CONFIG = {
  API: {
    BASE_URL: "https://api.gonzatechcr.com",
    // BASE_URL: 'http://localhost:3000',
    WS_URL: "wss://api.gonzatechcr.com/realtime",
    // WS_URL: 'ws://localhost:3001/realtime',
    TIMEOUT: 30000,
    RETRY_ATTEMPTS: 3,
  },

  APP: {
    NAME: "Mi Tienda",
    VERSION: "1.0.0",
    DEFAULT_PROJECT: "tienda",
    DEFAULT_THEME: "light",
  },

  PAGINATION: {
    DEFAULT_PER_PAGE: 10,
    MAX_PER_PAGE: 100,
    DEFAULT_PAGE: 1,
  },

  STORAGE: {
    TOKEN: "authToken",
    PROJECT_ID: "projectId",
    USER: "userData",
    THEME: "theme",
  },

  ENDPOINTS: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    ME: "/auth/me",
    TABLES: "/api/tables",
    TABLE_STRUCTURE: (name) => `/api/tables/${name}/structure`,
    CRUD: (table) => `/api/${table}`,
    CRUD_BY_ID: (table, id) => `/api/${table}/${id}`,
    RESTORE: (table, id) => `/api/${table}/${id}/restore`,
    PERMANENT_DELETE: (table, id) => `/api/${table}/${id}/permanent`,
    DELETED: (table) => `/api/${table}/deleted`,
    SEARCH_ENABLE: (table) => `/api/search/${table}/enable`,
    SEARCH_DISABLE: (table) => `/api/search/${table}/disable`,
    SEARCH_STATUS: (table) => `/api/search/${table}/status`,
    EXPORT: (table) => `/api/export/${table}`,
    EXPORT_WITH_RELATIONS: (table) => `/api/export/${table}/with-relations`,
    MEDIA_UPLOAD: "/api/media/upload",
    MEDIA_FILES: "/api/media/files",
    MEDIA_FOLDER: "/api/media/folders",
    API_KEYS: "/api/api-keys",
    SCALES: "/api/scales",
    SCALES_LIVE: "/api/scales/live",
    SCALES_WEIGHT: "/api/scales/weights",
    ADMIN_PROJECTS: "/api/admin/projects",
  },
};

export default CONFIG;

if (typeof window !== "undefined") {
  window.CONFIG = CONFIG;
}
