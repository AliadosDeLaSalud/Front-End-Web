# Medexa - Sistema de Administración Hospitalaria

Sistema web de administración para la gestión de hospitales, especialidades médicas, médicos y configuraciones hospitalarias. Este sistema está diseñado para ser consumido por la aplicación móvil de Medexa desarrollada en Flutter.

## Características

- **Autenticación segura** con JWT
- **Gestión de Hospitales** - CRUD completo para administrar hospitales
- **Gestión de Especialidades Médicas** - Registro y administración de especialidades
- **Gestión de Médicos** - Registro de médicos con búsqueda inteligente de personas
- **Relación Hospital-Especialidades** - Vincular hospitales con especialidades disponibles
- **Interfaz moderna y responsiva** con paleta de colores personalizada
- **Arquitectura limpia** con separación de capas

## Tecnologías

- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **React Router DOM** - Navegación
- **Axios** - Cliente HTTP
- **CSS Modules** - Estilos con alcance de componente

## Estructura del Proyecto

```
src/
├── core/                      # Configuración central
│   ├── config/               # Configuración de API y Axios
│   ├── constants/            # Constantes (colores, etc.)
│   └── types/                # Tipos compartidos
├── features/                  # Módulos por funcionalidad
│   ├── auth/                 # Autenticación
│   │   ├── components/       # Componentes de login
│   │   ├── hooks/            # Context y hooks de auth
│   │   └── services/         # Servicios de autenticación
│   ├── hospitals/            # Gestión de hospitales
│   ├── specialties/          # Gestión de especialidades
│   └── doctors/              # Gestión de médicos
└── shared/                    # Componentes y utilidades compartidas
    ├── components/           # Componentes reutilizables
    ├── layouts/              # Layouts (Dashboard, etc.)
    └── utils/                # Utilidades compartidas
```

## Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd Front-End-Web
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar la URL del API:
   - El archivo de configuración está en `src/core/config/api.config.ts`
   - Por defecto apunta a: `https://medexa-api-ayexf7gsf7dncsdy.centralus-01.azurewebsites.net`

4. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

5. Abrir en el navegador:
```
http://localhost:5173
```

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la build de producción
- `npm run lint` - Ejecuta el linter

## Configuración del API

El archivo `src/core/config/api.config.ts` contiene la configuración del API:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://medexa-api-ayexf7gsf7dncsdy.centralus-01.azurewebsites.net',
  ENDPOINTS: {
    LOGIN: '/api/login/authentication',
    HOSPITALS: '/api/hospitals',
    SPECIALTIES: '/api/specialties',
    DOCTORS: '/api/doctors',
    PERSONS: '/api/persons',
  },
  TIMEOUT: 30000,
};
```

## Paleta de Colores

El sistema utiliza una paleta de colores moderna y amigable definida en `src/core/constants/colors.ts`:

- **Turquoise** (#2FCCC5) - Color principal
- **Light Blue** (#43ADD4) - Color secundario
- **Soft Blue** (#6D96E8) - Acentos
- **Lilac** (#D194DA) - Detalles
- **Pink Strong** (#DA8DB7) - Botones de acción
- **Pink Light** (#F7C2D2) - Fondos suaves
- **Pastel Orange** (#FFCD90) - Acentos cálidos
- **Warm Gray** (#D3C6BE) - Neutrales

## Módulos Principales

### 1. Autenticación
- Login con usuario y contraseña
- Almacenamiento seguro de token JWT
- Rutas protegidas
- Auto-renovación de sesión

### 2. Dashboard
- Vista general del sistema
- Estadísticas rápidas
- Acceso rápido a módulos

### 3. Hospitales
- Crear, editar y eliminar hospitales
- Información completa: nombre, dirección, contacto
- Búsqueda y filtrado

### 4. Especialidades Médicas
- Gestión de especialidades
- Descripción detallada de cada especialidad
- Vinculación con hospitales

### 5. Médicos
- Registro de médicos
- Búsqueda inteligente de personas
- Asignación de especialidad y hospital
- Número de licencia médica

## API Endpoints Utilizados

### Autenticación
- `POST /api/login/authentication` - Login

### Hospitales
- `GET /api/hospitals` - Listar todos
- `GET /api/hospitals/:id` - Obtener uno
- `POST /api/hospitals` - Crear
- `PUT /api/hospitals/:id` - Actualizar
- `DELETE /api/hospitals/:id` - Eliminar

### Especialidades
- `GET /api/specialties` - Listar todas
- `GET /api/specialties/:id` - Obtener una
- `POST /api/specialties` - Crear
- `PUT /api/specialties/:id` - Actualizar
- `DELETE /api/specialties/:id` - Eliminar

### Médicos
- `GET /api/doctors` - Listar todos
- `GET /api/doctors/:id` - Obtener uno
- `POST /api/doctors` - Crear
- `PUT /api/doctors/:id` - Actualizar
- `DELETE /api/doctors/:id` - Eliminar

### Personas
- `GET /api/persons` - Listar todas
- `GET /api/persons/search?q=query` - Buscar personas

## Credenciales de Prueba

Para probar el sistema, puedes usar las siguientes credenciales (ajusta según tu API):
```
Usuario: maria
Contraseña: [tu contraseña]
```

## Deployment

### Build para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

### Variables de Entorno

Para diferentes entornos, puedes crear archivos `.env`:

```env
VITE_API_BASE_URL=https://tu-api-url.com
```

Y usar en el código:
```typescript
const API_URL = import.meta.env.VITE_API_BASE_URL;
```

## Buenas Prácticas Implementadas

1. **Arquitectura limpia** - Separación de responsabilidades
2. **TypeScript** - Tipado fuerte para prevenir errores
3. **CSS Modules** - Estilos con alcance local
4. **Axios Interceptors** - Manejo centralizado de autenticación
5. **Context API** - Estado global de autenticación
6. **Protected Routes** - Seguridad en rutas
7. **Error Handling** - Manejo robusto de errores
8. **Loading States** - Feedback visual al usuario
9. **Responsive Design** - Adaptable a diferentes pantallas
10. **Clean Code** - Código legible y mantenible

## Soporte

Para preguntas o problemas, contacta al equipo de desarrollo.

## Licencia

Medexa © 2025 - Sistema de gestión médica
