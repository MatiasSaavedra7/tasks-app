# MERN Task Manager

Una aplicación completa para la gestión de tareas construida con el stack MERN (MongoDB, Express, React, Node.js).

## Características

- **Gestión de Tareas (CRUD)**:
  - Crear nuevas tareas con título y descripción.
  - Editar tareas existentes.
  - Eliminar tareas.
  - Marcar tareas como completadas o pendientes.
- **Filtros y Vistas**:
  - Vista de inicio mostrando solo tareas pendientes.
  - Vista completa de todas las tareas (historial).
- **Interfaz Moderna**:
  - Diseño responsivo con Tailwind CSS.
  - Tema Oscuro / Claro (Dark Mode).
  - Iconos SVG personalizados y accesibles.
- **Arquitectura**:
  - **Frontend**: React (Vite) + TypeScript con Hooks personalizados y cliente HTTP nativo (`fetch`).
  - **Backend**: API RESTful con Node.js y Express.
  - **Base de Datos**: MongoDB con Mongoose.

## Tecnologías Utilizadas

### Backend

- Node.js
- Express
- MongoDB & Mongoose
- JWT (JSON Web Tokens) para autenticación
- Morgan (Middleware de logging)

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- React Router 7

## Instalación y Ejecución

### Requisitos Previos

- Node.js instalado.
- MongoDB ejecutándose localmente o una URI de conexión.

### 1. Configuración del Backend

```bash
# Instalar dependencias
npm install

# Crear archivo .env en la raíz con:
PORT=3000
MONGODB_URI=mongodb://localhost/tasks_db
TOKEN_SECRET=tu_secreto_jwt
FRONTEND_URL=http://localhost:5173

# Iniciar servidor en modo desarrollo
npm run dev
```

### 2. Configuración del Frontend

```bash
cd client

# Instalar dependencias
npm install

# Crear archivo .env en la carpeta client con:
VITE_API_URL=http://localhost:3000/api/v1

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.
