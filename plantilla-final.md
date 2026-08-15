"Usando el prompt universal, quiero implementar esta aplicación en Python con Flask, Jinja2, Tailwind CSS y Alpine.js. Por favor, genera el código completo."

[
    # PROYECTO: [Website-admin]

## 📌 CONTEXTO GENERAL

Quiero construir una aplicación web/móvil/de escritorio completa que consuma una API RESTful multi-tenant. La API ya está documentada y funcional. Necesito una implementación limpia, profesional y bien documentada.

---

## 🔗 ESPECIFICACIONES DE LA API

### API Base
- **URL:** `https://api.gonzatechcr.com`
- **Documentación:** [Backend Portable API v2.0.0]
- **Autenticación:** JWT Bearer Token + API Keys
- **Multi-tenant:** Header `X-Project-ID` en todas las peticiones

### Endpoints Principales
```yaml
Autenticación:
  POST /auth/login          # Login con email/password
  POST /auth/register       # Registro de usuario
  GET  /auth/me            # Obtener usuario actual

CRUD Dinámico:
  GET    /api/{table}      # Listar con filtros y relaciones
  POST   /api/{table}      # Crear registro
  GET    /api/{table}/{id} # Obtener por ID
  PUT    /api/{table}/{id} # Actualizar
  DELETE /api/{table}/{id} # Soft delete

Características:
  GET /api/{table}?search=text  # Búsqueda full-text
  GET /api/export/{table}       # Exportar CSV/Excel/PDF
  POST /api/media/upload        # Subir archivos
  WebSocket /realtime           # Conexión en tiempo real
```
### Modelo de Datos (Tablas disponibles)

```json
{
  "products": {
    "id": "number",
    "name": "string",
    "price": "number",
    "stock": "number",
    "category_id": "number (FK)",
    "image": "string (file)",
    "status": "string (active|draft|inactive)",
    "description": "text",
    "created_at": "timestamp",
    "updated_at": "timestamp",
    "deleted_at": "timestamp (nullable)"
  },
  "categories": {
    "id": "number",
    "name": "string",
    "slug": "string",
    "description": "text",
    "created_at": "timestamp",
    "updated_at": "timestamp"
  }
}
```

### 🎯 REQUISITOS DE LA APLICACIÓN

```txt
Funcionalidades Obligatorias
1. Autenticación y Seguridad
□ Página de Login con campos: projectId, email, password
□ Almacenamiento seguro del token JWT
□ Redirección automática si no está autenticado
□ Sistema de logout
□ Manejo de sesiones expiradas (401)
2. Dashboard
□ Resumen con tarjetas de estadísticas (total productos, categorías, etc.)
□ Actividad reciente (últimos productos creados)
□ Acciones rápidas (botones para crear producto, categoría)
□ Información del proyecto y usuario
3. CRUD de Productos
□ Listado de productos con tabla (ID, nombre, precio, stock, categoría, estado)
□ Paginación (10 items por página)
□ Filtros: búsqueda por nombre, filtro por categoría
□ Crear producto con: nombre, precio, stock, categoría, descripción, imagen
□ Editar producto (con posibilidad de cambiar imagen)
□ Eliminar producto (soft delete con confirmación)
□ Subida de imágenes (multipart/form-data)
4. Características Técnicas
□ Interfaz responsive (mobile-first)
□ Tema oscuro/claro (persistente en localStorage)
□ Sistema de notificaciones (toasts)
□ Modales para formularios
□ Manejo de errores consistente
□ Loading states en todas las operaciones
□ Código modular y reutilizable
Funcionalidades Extra (Opcionales)
□ WebSocket para actualizaciones en tiempo real
□ Exportación de datos (CSV/Excel/PDF)
□ Búsqueda full-text
□ Gestión de API Keys
□ Biblioteca multimedia
```
### Principios de Diseño

```txt
Clean Code: Código legible y autodocumentado

DRY: No repetir código

KISS: Mantenerlo simple

SOLID: Principios de diseño

Component-Based: Arquitectura basada en componentes

State Management: Gestión de estado predecible
```

### 🛠️ ESPECIFICACIONES POR TECNOLOGÍA
🐍 Python (Flask/Django)
```yaml

Framework: Flask 3.0+ o Django 5.0+
Templates: Jinja2 (Flask) o Django Templates
CSS: Tailwind CSS con Flowbite
JavaScript: Alpine.js o HTMX
Database: SQLAlchemy (Flask) o Django ORM
Testing: pytest
Deployment: Gunicorn + Nginx
```
### 📋 ENTREGABLES REQUERIDOS
```txt
Código Fuente
□ Código completo y funcional
□ Comentarios en español/inglés
□ Estructura de carpetas organizada
□ Variables de entorno configuradas
□ Archivos de ejemplo (.env.example)
Documentación
□ README.md con:
Instalación y configuración

Variables de entorno

Scripts disponibles

Estructura del proyecto

□ Guía de uso para desarrolladores
□ Documentación de la API consumida

SEO y Rendimiento
□ Meta tags optimizados
□ Open Graph para redes sociales
□ Schema.org markup
□ Lighthouse score > 90
```
### 🎨 DISEÑO Y UX
Paleta de Colores
```css
--primary: #4f46e5    /* Indigo */
--success: #10b981    /* Emerald */
--warning: #f59e0b    /* Amber */
--error: #ef4444      /* Red */
--info: #3b82f6       /* Blue */
--text-primary: #1f2937
--text-secondary: #4b5563
--bg-primary: #ffffff
--bg-secondary: #f3f4f6
--border-color: #e5e7eb
```
### Componentes UI Requeridos

```txt
Botones: Primary, Secondary, Success, Danger, Small, Large

Tarjetas: Card con header, body, footer

Tablas: Con paginación, ordenamiento, filtros

Formularios: Inputs, Selects, Textareas, Validación

Modales: Confirmación, Formularios, Alertas

Notificaciones: Toast messages (success, error, warning, info)

Badges: Status, Tags, Labels

Loading: Spinners, Skeleton loaders

Empty States: Mensajes cuando no hay datos
```
### Responsive Breakpoints
```css
/* Mobile First */
@media (max-width: 480px)   /* Móviles pequeños */
@media (max-width: 768px)   /* Tablets */
@media (max-width: 1024px)  /* Laptops */
@media (min-width: 1025px)  /* Desktop */
```

### 🔧 CONFIGURACIÓN DEL PROYECTO
```env
# API Configuration
API_BASE_URL=https://api.gonzatechcr.com
API_WS_URL=wss://api.gonzatechcr.com/realtime
API_TIMEOUT=30000

# Application
APP_NAME=Mi Tienda
APP_VERSION=1.0.0
DEFAULT_PROJECT=tienda

# Authentication
JWT_STORAGE_KEY=authToken
PROJECT_STORAGE_KEY=projectId
USER_STORAGE_KEY=userData
THEME_STORAGE_KEY=theme

# Features
ENABLE_WEBSOCKET=true
ENABLE_EXPORT=true
ENABLE_SEARCH=true
```
### Scripts de Desarrollo
```json
{
  "scripts": {
    "dev": "Comando para desarrollo",
    "build": "Comando para producción",
    "start": "Comando para iniciar servidor",
    "test": "Comando para pruebas",
    "lint": "Comando para linting",
    "format": "Comando para formateo"
  }
}
```

### 🧪 CRITERIOS DE ACEPTACIÓN
```txt
Funcionales
□ El login funciona correctamente con credenciales válidas
□ El dashboard muestra estadísticas reales
□ Se pueden crear productos con imagen
□ Se pueden editar productos
□ Se pueden eliminar productos (soft delete)
□ Los filtros y búsqueda funcionan
□ La paginación funciona correctamente
□ El tema oscuro/claro persiste
□ Las notificaciones se muestran correctamente
Técnicos
□ Código libre de errores en consola
□ Linting pasa sin errores
□ Performance aceptable (Lighthouse > 80)
□ Accesibilidad básica (ARIA labels)
□ SEO básico implementado
□ Código documentado
UX
□ Interfaz responsive
□ Feedback visual en todas las acciones
□ Loading states durante operaciones
□ Mensajes de error claros
□ Navegación intuitiva
```

### 📝 NOTAS PARA EL DESARROLLADOR

```txt
Estilo de Código
Usar nombres descriptivos en variables y funciones

Mantener funciones pequeñas y con una sola responsabilidad

Documentar funciones complejas con JSDoc/TSDoc

Seguir el estilo de la comunidad (PEP8, Google Style, etc.)

Manejo de Errores
Siempre mostrar feedback visual al usuario

Loggear errores en desarrollo

No mostrar errores técnicos al usuario final

Implementar retry en peticiones fallidas

Performance
Lazy loading de imágenes y componentes

Debounce en búsquedas

Paginación en servidor (no en cliente)

Cache de respuestas GET cuando sea posible

Seguridad
No almacenar contraseñas en texto plano

Usar HTTPS en producción

Validar inputs en cliente y servidor

Sanitizar datos antes de mostrarlos
```
### 🎯 EJEMPLO DE RESPUESTA ESPERADA
```txt
La respuesta debe incluir:

Estructura completa del proyecto con todos los archivos

Código funcional listo para ejecutar

Instrucciones de instalación paso a paso

Ejemplos de uso con capturas o descripciones

Guía de despliegue para producción

Documentación de la API y componentes
]