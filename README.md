# Sistema web de gestion de cursos

<p align="center">
  <img src="https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white" />
  <img src="https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white" />
  <img src="https://img.shields.io/badge/.NET-10-512BD4?logo=dotnet&logoColor=white" />
  <img src="https://img.shields.io/badge/ASP.NET%20Core-Web%20API-512BD4?logo=dotnet&logoColor=white" />
  <img src="https://img.shields.io/badge/Postman-Collection-FF6C37?logo=postman&logoColor=white" />
  <img src="https://img.shields.io/badge/Estado-Concluido-2E7D32" />
</p>

Aplicacion web para la gestion basica de cursos, desarrollada como proyecto integrador de la asignatura **Desarrollo de Aplicaciones Web Avanzado** (primer parcial).

El proyecto esta dividido en dos partes:

- `frontend/`: interfaz web en Angular.
- `backend/`: API REST en ASP.NET Core Web API.

## Alcance actual

Esta version cubre el alcance trabajado hasta la **semana 8** del documento del proyecto:

- Frontend con Angular, componentes y Bootstrap.
- Backend con ASP.NET Core Web API (CRUD en memoria).
- Coleccion Postman para pruebas de la API.
- Sin base de datos, sin Entity Framework, sin autenticacion y sin consumo HttpClient entre frontend y backend.

## Tecnologias

### Frontend

| Tecnologia | Uso |
|---|---|
| Angular 22 | Framework principal del frontend |
| Bootstrap 5 | Estilos y maquetado responsivo |
| Lucide Angular | Iconos en la interfaz |
| npm | Gestion de paquetes |

### Backend

| Tecnologia | Uso |
|---|---|
| ASP.NET Core Web API | API REST |
| C# | Lenguaje del backend |
| .NET 10 (SDK) | Plataforma de ejecucion |

### Pruebas

| Herramienta | Uso |
|---|---|
| Postman | Pruebas de los endpoints de la API |

## Funcionalidades implementadas

### Backend (API REST)

- `GET /api/cursos` - Listar cursos
- `GET /api/cursos/{id}` - Obtener curso por ID
- `POST /api/cursos` - Registrar curso
- `PUT /api/cursos/{id}` - Actualizar curso
- `DELETE /api/cursos/{id}` - Eliminar curso

> Los datos se manejan en memoria mediante un servicio registrado con `AddSingleton`.

### Frontend

- Encabezado y pie de pagina.
- Lista de cursos en tabla.
- Formulario para registrar cursos.
- Cambio de estado activo/inactivo desde la interfaz.
- Uso de interpolacion, `*ngFor`, `*ngIf`, `(click)` y `ngModel`.

## Estructura del proyecto

```text
sistema-gestion-de-cursos/
├── backend/
│   ├── Controllers/      # Endpoints de la API
│   ├── Models/           # Modelo Curso
│   ├── Services/         # Logica y datos en memoria
│   ├── postman/          # Coleccion Postman
│   └── Program.cs        # Configuracion de la aplicacion
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── components/  # Header, footer, lista y formulario
│   │       └── app.ts       # Componente principal
│   ├── angular.json
│   └── package.json
└── README.md
```

## Requisitos

- Node.js y npm
- .NET SDK 10

## Ejecucion del frontend

```bash
cd frontend
npm install
npm start
```

Luego abre en el navegador: `http://localhost:4200`

## Ejecucion del backend

```bash
cd backend
dotnet restore
dotnet run
```

URL local: `http://localhost:5000`

## Pruebas con Postman

La coleccion se encuentra en:

```text
backend/postman/Sistema Gestion de Cursos API.postman_collection.json
```

Variable recomendada en Postman:

| Variable | Valor |
|---|---|
| `baseUrl` | `http://localhost:5000` |

## Notas

- El frontend y el backend funcionan de forma independiente en esta etapa.
- Los datos del frontend estan definidos en memoria para evidenciar la interfaz.
- Los datos del backend tambien estan en memoria (sin persistencia en base de datos).
