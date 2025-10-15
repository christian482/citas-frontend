# Sistema de Citas - Frontend

Este es el frontend de un sistema de gestión de citas médicas desarrollado en Angular 17.

## Funcionalidades

- **Dashboard**: Vista general con estadísticas de citas
- **Lista de Citas**: Ver todas las citas con filtros por estado y búsqueda
- **Crear/Editar Citas**: Formularios para gestionar citas
- **Detalles de Cita**: Vista completa de una cita con información del paciente, médico y consultorio
- **Gestión de Estados**: Cambiar estados de citas (Pendiente, Confirmada, Completada, Cancelada)

## Tecnologías Utilizadas

- Angular 17 (Standalone Components)
- Bootstrap 5
- TypeScript
- SCSS
- HttpClient para comunicación con el backend
- Reactive Forms

## Configuración del Backend

Antes de ejecutar el frontend, asegúrate de:

1. Tener tu backend de citas ejecutándose
2. Actualizar la URL del backend en `src/environments/environment.ts`:
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:8080/api' // Cambia por tu URL
   };
   ```

## Instalación y Ejecución

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo**:
   ```bash
   ng serve
   ```
   
   La aplicación estará disponible en `http://localhost:4200`

3. **Compilar para producción**:
   ```bash
   ng build --configuration production
   ```

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── dashboard/          # Dashboard principal
│   │   ├── citas-list/         # Lista de citas
│   │   ├── cita-form/          # Formulario crear/editar cita
│   │   └── cita-detail/        # Detalles de cita
│   ├── models/
│   │   ├── cita.model.ts       # Modelos de citas
│   │   └── common.model.ts     # Modelos de pacientes, médicos, consultorios
│   ├── services/
│   │   ├── citas.service.ts    # Servicio para gestión de citas
│   │   └── common.service.ts   # Servicio para pacientes, médicos, consultorios
│   └── app.routes.ts           # Configuración de rutas
├── environments/               # Configuración de entornos
└── styles.scss                # Estilos globales
```

## API Endpoints Esperados

El frontend espera que el backend tenga los siguientes endpoints:

### Citas
- `GET /api/citas` - Obtener todas las citas
- `GET /api/citas/{id}` - Obtener cita por ID
- `POST /api/citas` - Crear nueva cita
- `PUT /api/citas/{id}` - Actualizar cita
- `DELETE /api/citas/{id}` - Eliminar cita
- `PUT /api/citas/{id}/estado/{estado}` - Cambiar estado de cita
- `GET /api/citas/paciente/{id}` - Obtener citas por paciente
- `GET /api/citas/medico/{id}` - Obtener citas por médico

### Pacientes
- `GET /api/pacientes` - Obtener todos los pacientes
- `GET /api/pacientes/{id}` - Obtener paciente por ID

### Médicos
- `GET /api/medicos` - Obtener todos los médicos
- `GET /api/medicos/{id}` - Obtener médico por ID

### Consultorios
- `GET /api/consultorios` - Obtener todos los consultorios
- `GET /api/consultorios/{id}` - Obtener consultorio por ID

## Navegación

- `/` - Redirige al dashboard
- `/dashboard` - Dashboard principal
- `/citas` - Lista de citas
- `/citas/nueva` - Crear nueva cita
- `/citas/editar/:id` - Editar cita existente
- `/citas/:id` - Ver detalles de cita

## Configuración CORS

Asegúrate de que tu backend permita solicitudes desde `http://localhost:4200` durante el desarrollo.

## Características Adicionales

- **Responsive Design**: Compatible con dispositivos móviles
- **Manejo de Errores**: Mensajes de error claros al usuario
- **Loading States**: Indicadores de carga durante operaciones
- **Validación de Formularios**: Validación del lado cliente
- **Estados de Citas**: Sistema de estados con colores distintivos

## Desarrollo

Para contribuir al proyecto:

1. Crea una rama para tu feature
2. Sigue las convenciones de código de Angular
3. Asegúrate de que todas las funcionalidades funcionen correctamente
4. Prueba la integración con el backend

## Notas

- El proyecto utiliza Angular 17 con Standalone Components
- Configurado para SSR (Server Side Rendering)
- Incluye TypeScript estricto para mejor desarrollo
