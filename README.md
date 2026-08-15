# 🏪 Mi Tienda - Web Vanilla

Aplicación web para gestión de tienda construida con HTML, CSS y JavaScript puro (Vanilla JS), consumiendo una API RESTful multi-tenant.

## 📋 Características

- ✅ **Autenticación** - Login con JWT y API Keys
- ✅ **Dashboard** - Panel de control con estadísticas
- ✅ **CRUD Completo** - Crear, Leer, Actualizar, Eliminar productos
- ✅ **Filtros y Búsqueda** - Filtrado por categoría y búsqueda
- ✅ **Paginación** - Navegación entre páginas
- ✅ **Subida de Imágenes** - Upload de imágenes para productos
- ✅ **Tema Oscuro/Claro** - Cambio de tema persistente
- ✅ **Responsive** - Adaptado a móviles y tablets
- ✅ **Modales** - Sistema de modales reutilizables
- ✅ **Notificaciones** - Sistema de toast notifications

## 🚀 Tecnologías

- HTML5
- CSS3 (Variables CSS, Flexbox, Grid)
- JavaScript Vanilla (ES6+)
- Fetch API
- Web Components (custom)

## 📁 Estructura del Proyecto
```txt
web-vanilla/
├── public/
│ ├── assets/
│ │ └── icons/
│ ├── css/
│ │ ├── reset.css
│ │ ├── variables.css
│ │ ├── components.css
│ │ └── styles.css
│ ├── js/
│ │ ├── api/
│ │ │ ├── client.js
│ │ │ ├── auth.js
│ │ │ └── crud.js
│ │ ├── components/
│ │ │ ├── Toast.js
│ │ │ └── Modal.js
│ │ ├── utils/
│ │ │ ├── helpers.js
│ │ │ └── validators.js
│ │ ├── config.js
│ │ └── app.js
│ ├── index.html
│ ├── login.html
│ ├── dashboard.html
│ └── products.html
├── config/
│ └── app.config.js
├── .gitignore
└── README.md
```

## 🔧 Instalación y Uso

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/web-vanilla-tienda.git
cd web-vanilla-tienda
```
### 2. Servir la aplicación

```bash
# Usando Node.js
npx serve public -p 3000

# Usando Python
python -m http.server 3000 --directory public

# Usando PHP
php -S localhost:3000 -t public
```
### 3. Abrir en el navegador
```txt
http://localhost:3000
```
### 4. Credenciales de prueba
```txt
Proyecto: tienda
Email: admin@tienda.com
Password: admin123456
```

### 📡 API
La aplicación está configurada para usar la API:

Producción: https://api.gonzatechcr.com

Desarrollo: http://localhost:3000 (cambiar en js/config.js)

🎨 Personalización
Configurar API
Editar public/js/config.js:
```js
API: {
  BASE_URL: 'https://tu-api.com',
  // BASE_URL: 'http://localhost:3000',
}
```
### Cambiar Tema
El tema se guarda en localStorage con la clave theme.

### 📚 Documentación de la API
La API utilizada es Backend Portable API v2.0.0

Documentación: Backend Portable API

Endpoints principales:

/auth/login - Autenticación

/api/{table} - CRUD dinámico

/api/search/{table}/enable - Búsqueda full-text

/api/export/{table} - Exportación de datos

/api/media/upload - Subida de archivos

### 🤝 Contribuir
Fork el proyecto

Crea tu rama (git checkout -b feature/AmazingFeature)

Commit tus cambios (git commit -m 'Add some AmazingFeature')

Push a la rama (git push origin feature/AmazingFeature)

Abre un Pull Request

### 📄 Licencia
MIT License - ver LICENSE para más detalles.

### 👤 Autor
Tu Nombre - @tusuario

### ⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
```txt

### Paso 5: Crear archivo `LICENSE`

**`LICENSE`**
```text
MIT License

Copyright (c) 2024 Tu Nombre

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```