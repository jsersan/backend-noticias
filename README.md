# Backend Noticias

[![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](#licencia)

API REST para la gestión de un portal de noticias. Desarrollada con **Node.js**, **Express** y **MongoDB**, permite administrar publicaciones, categorías, autores, comentarios y usuarios, con autenticación mediante JWT y diferentes niveles de permisos.

## Descripción

`backend-noticias` proporciona la lógica de servidor necesaria para un sitio o aplicación móvil de noticias. Centraliza el acceso a los datos, la autenticación de usuarios y las operaciones de creación, edición y consulta de contenido periodístico.

El proyecto está pensado como una base escalable para medios digitales, blogs o aplicaciones de información. Separa rutas, controladores, servicios y modelos para facilitar el mantenimiento y la incorporación de nuevas funcionalidades.

## Características

- CRUD completo de noticias y artículos.
- Gestión de categorías y etiquetas.
- Registro e inicio de sesión de usuarios.
- Autenticación con JWT y rutas protegidas.
- Roles de administrador, editor y lector.
- Comentarios asociados a cada noticia.
- Búsqueda por título, contenido o categoría.
- Paginación y ordenación de resultados.
- Carga de imágenes para portadas.
- Validación de datos de entrada.
- Manejo centralizado de errores.
- Configuración mediante variables de entorno.

## Tecnologías

| Tecnología | Uso |
|---|---|
| Node.js | Entorno de ejecución |
| Express | Framework HTTP y rutas |
| TypeScript | Tipado y organización del código |
| MongoDB | Base de datos NoSQL |
| Mongoose | Modelado de datos y consultas |
| JWT | Autenticación basada en tokens |
| bcrypt | Hash de contraseñas |
| Multer | Subida de imágenes |
| Zod / Joi | Validación de esquemas |
| Helmet | Cabeceras de seguridad |
| CORS | Control de acceso desde el frontend |
| Jest / Vitest | Pruebas automatizadas |
| Docker | Despliegue reproducible, opcional |

## Arquitectura

El backend sigue una arquitectura por capas:

```text
Cliente (web o móvil)
        │
        ▼
Rutas y middlewares
        │
        ▼
Controladores
        │
        ▼
Servicios de negocio
        │
        ▼
Modelos de Mongoose
        │
        ▼
MongoDB
```

Las rutas definen los endpoints, los controladores gestionan la petición y la respuesta, y los servicios concentran la lógica de negocio. Los modelos representan las colecciones de la base de datos.

## Requisitos previos

- Node.js 18 o superior.
- npm 9 o superior.
- MongoDB local o una instancia en MongoDB Atlas.
- Opcional: Docker y Docker Compose.

Comprueba las versiones instaladas:

```bash
node --version
npm --version
```

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/jsersan/backend-noticias.git
```

2. Accede al directorio:

```bash
cd backend-noticias
```

3. Instala las dependencias:

```bash
npm install
```

4. Crea el archivo de variables de entorno:

```bash
cp .env.example .env
```

En Windows:

```powershell
Copy-Item .env.example .env
```

5. Configura los valores de `.env`.

6. Inicia el servidor en desarrollo:

```bash
npm run dev
```

La API estará disponible por defecto en `http://localhost:3000`.

## Variables de entorno

```env
# Servidor
PORT=3000
NODE_ENV=development

# Base de datos
MONGODB_URI=mongodb://localhost:27017/noticias

# Autenticación
JWT_SECRET=cambia_este_valor_por_una_clave_segura
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:4200

# Subida de archivos
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880

# Correo, opcional
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=usuario@example.com
SMTP_PASS=contraseña
```

No subas el archivo `.env` al repositorio. Utiliza valores diferentes en desarrollo, pruebas y producción.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor con recarga automática |
| `npm start` | Ejecuta la versión compilada |
| `npm run build` | Compila TypeScript |
| `npm test` | Ejecuta las pruebas |
| `npm run lint` | Analiza el código con ESLint |
| `npm run format` | Formatea el código con Prettier |
| `npm run seed` | Carga datos de ejemplo, si está configurado |

Los scripts exactos pueden variar según `package.json`.

## Endpoints principales

### Autenticación

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/api/auth/register` | Registra un nuevo usuario |
| `POST` | `/api/auth/login` | Inicia sesión y devuelve un token |
| `GET` | `/api/auth/profile` | Obtiene el perfil autenticado |
| `PUT` | `/api/auth/profile` | Actualiza los datos del perfil |

### Noticias

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/noticias` | Lista noticias con paginación |
| `GET` | `/api/noticias/:id` | Obtiene una noticia por ID o slug |
| `POST` | `/api/noticias` | Crea una noticia, requiere autenticación |
| `PUT` | `/api/noticias/:id` | Actualiza una noticia |
| `DELETE` | `/api/noticias/:id` | Elimina una noticia |
| `GET` | `/api/noticias/buscar?q=texto` | Busca noticias por texto |

### Categorías

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/categorias` | Lista las categorías |
| `POST` | `/api/categorias` | Crea una categoría |
| `PUT` | `/api/categorias/:id` | Actualiza una categoría |
| `DELETE` | `/api/categorias/:id` | Elimina una categoría |

### Comentarios

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/noticias/:id/comentarios` | Lista los comentarios de una noticia |
| `POST` | `/api/noticias/:id/comentarios` | Añade un comentario |
| `DELETE` | `/api/comentarios/:id` | Elimina un comentario propio o de administrador |

### Usuarios

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/usuarios` | Lista usuarios, solo administradores |
| `GET` | `/api/usuarios/:id` | Obtiene un usuario |
| `PUT` | `/api/usuarios/:id` | Actualiza un usuario |
| `DELETE` | `/api/usuarios/:id` | Elimina un usuario |

## Ejemplos de uso

### Registro

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Ana","email":"ana@example.com","password":"Password123"}'
```

### Inicio de sesión

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ana@example.com","password":"Password123"}'
```

### Crear una noticia

```bash
curl -X POST http://localhost:3000/api/noticias \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN" \
  -d '{
    "titulo": "Nueva noticia",
    "resumen": "Breve descripción de la noticia",
    "contenido": "Contenido completo del artículo",
    "categoria": "ID_DE_CATEGORIA"
  }'
```

### Listar noticias con paginación

```bash
curl "http://localhost:3000/api/noticias?page=1&limit=10&sort=-createdAt"
```

Respuesta de ejemplo:

```json
{
  "data": [
    {
      "_id": "658f1c...",
      "titulo": "Nueva noticia",
      "resumen": "Breve descripción",
      "categoria": "Tecnología",
      "autor": "Ana",
      "createdAt": "2026-12-17T10:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "totalPages": 5
  }
}
```

### Buscar noticias

```bash
curl "http://localhost:3000/api/noticias/buscar?q=blockchain"
```

## Modelos de datos

### Noticia

```ts
{
  titulo: string;
  slug: string;
  resumen: string;
  contenido: string;
  imagen?: string;
  categoria: ObjectId;
  autor: ObjectId;
  estado: 'borrador' | 'publicado' | 'archivado';
  destacada: boolean;
  etiquetas: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Usuario

```ts
{
  nombre: string;
  email: string;
  password: string;
  rol: 'admin' | 'editor' | 'lector';
  activo: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Comentario

```ts
{
  texto: string;
  noticia: ObjectId;
  autor: ObjectId;
  createdAt: Date;
}
```

## Autenticación y roles

Las rutas protegidas esperan una cabecera con el token:

```http
Authorization: Bearer <token>
```

Roles recomendados:

| Rol | Permisos |
|---|---|
| `admin` | Acceso total, gestión de usuarios y configuración |
| `editor` | Crear, editar y publicar noticias y categorías |
| `lector` | Consultar noticias y publicar comentarios |

Ejemplo de middleware de autorización:

```ts
export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.rol)) {
      return res.status(403).json({ message: 'No autorizado' });
    }
    next();
  };
};
```

## Subida de imágenes

Si el proyecto utiliza Multer, configura el almacenamiento y los tipos permitidos:

```ts
import multer from 'multer';

const upload = multer({
  dest: process.env.UPLOAD_DIR || 'uploads',
  limits: { fileSize: Number(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Formato no permitido'));
    }
    cb(null, true);
  },
});
```

Valida siempre el tipo real del archivo y no confíes únicamente en la extensión.

## Estructura del proyecto

```text
backend-noticias/
├── src/
│   ├── config/               # Conexión a MongoDB y configuración
│   ├── controllers/          # Controladores de la API
│   ├── middlewares/          # Autenticación, validación y errores
│   ├── models/               # Esquemas de Mongoose
│   ├── routes/               # Definición de endpoints
│   ├── services/             # Lógica de negocio
│   ├── utils/                # Funciones auxiliares
│   ├── app.ts                # Configuración de Express
│   └── server.ts             # Arranque del servidor
├── tests/                    # Pruebas unitarias e integración
├── uploads/                  # Archivos subidos, si aplica
├── .env.example
├── .gitignore
├── docker-compose.yml        # Opcional
├── Dockerfile                # Opcional
├── package.json
├── tsconfig.json
└── README.md
```

## Seguridad

- Guarda `JWT_SECRET` y credenciales fuera del repositorio.
- Hashea las contraseñas con bcrypt o Argon2.
- Valida y sanea todos los datos recibidos.
- Usa Helmet y una política CORS restrictiva.
- Limita los intentos de inicio de sesión.
- Aplica rate limiting a los endpoints públicos.
- Escapa el HTML del contenido si lo generas desde el cliente.
- Restringe la subida de archivos por tipo y tamaño.
- Utiliza HTTPS en producción.
- Revisa los permisos de cada ruta según el rol.

## Despliegue

### Compilación y ejecución

```bash
npm run build
npm start
```

### Docker

```bash
docker build -t backend-noticias .
docker run --env-file .env -p 3000:3000 backend-noticias
```

### Docker Compose

```bash
docker compose up -d
```

En producción, utiliza una base de datos gestionada, configura las variables desde el panel del proveedor y coloca la API detrás de un proxy inverso con HTTPS.

## Pruebas

```bash
npm test
```

Cobertura recomendada:

- Registro, login y expiración de tokens.
- Permisos por rol.
- CRUD de noticias y categorías.
- Validación de datos incorrectos.
- Paginación y búsqueda.
- Subida de imágenes no válidas.
- Manejo de errores de MongoDB.

## Buenas prácticas

- Mantén la lógica de negocio en servicios.
- Define DTOs para entradas y salidas.
- Versiona la API, por ejemplo `/api/v1`.
- Añade paginación a todos los listados.
- Devuelve códigos HTTP coherentes.
- Centraliza los mensajes de error.
- Documenta la API con OpenAPI o Swagger.
- Registra las peticiones con un identificador de correlación.
- Realiza copias de seguridad de la base de datos.

## Solución de problemas

### No se puede conectar a MongoDB

Comprueba que MongoDB está en ejecución y que `MONGODB_URI` es correcta. En Atlas, revisa las IP permitidas y las credenciales.

### Error 401 en rutas protegidas

El token falta, ha caducado o no es válido. Inicia sesión de nuevo y envía la cabecera `Authorization: Bearer <token>`.

### Error 403 al crear una noticia

El usuario autenticado no tiene el rol necesario. Revisa el middleware de autorización y el rol asignado.

### Las imágenes no se muestran

Verifica la ruta de almacenamiento, los permisos de la carpeta y que el servidor expone correctamente los archivos estáticos.

### El puerto 3000 está ocupado

Cambia el puerto en `.env` o detén el proceso que lo está usando:

```bash
PORT=3001 npm run dev
```

## Contribuir

1. Haz un fork del repositorio.
2. Crea una rama descriptiva:

```bash
git checkout -b feature/nueva-funcionalidad
```

3. Implementa el cambio y añade pruebas.
4. Ejecuta el linter y la suite de pruebas.
5. Confirma los cambios:

```bash
git commit -m "feat: añade filtros por categoría"
```

6. Sube la rama y abre una pull request.

Para reportar errores o proponer mejoras, utiliza los issues del repositorio.

## Licencia

Este proyecto se distribuye con fines educativos y de ejemplo. Consulta el archivo `LICENSE` del repositorio para conocer los términos exactos. Si no existe, contacta con el autor antes de reutilizar el código en un proyecto comercial.

## Autor

**jsersan**

- GitHub: [@jsersan](https://github.com/jsersan)
- Repositorio: [backend-noticias](https://github.com/jsersan/backend-noticias)

---

API desarrollada con Node.js, Express y MongoDB.
