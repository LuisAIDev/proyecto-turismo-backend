Proyecto Sistema de Turismo Rural - Backend API
Este proyecto corresponde a la evidencia GA7-220501096-AA5-EV03. Consiste en una API REST construida con Node.js, Express y PostgreSQL para la gestión de alojamientos y reservas turísticas.

🚀 Tecnologías Utilizadas
Node.js: Entorno de ejecución para JavaScript.

Express: Framework para la creación de la API.

PostgreSQL: Sistema de gestión de base de datos relacional.

CORS / Dotenv: Seguridad y manejo de variables de entorno.

📑 Documentación de Endpoints
A continuación, se describen las "puertas" de enlace de la API, divididas en seguridad, administración (CRUD) y acciones del negocio.

1. Seguridad y Autenticación

Nombre: Login de Usuario

URL: /login

Método: POST

Descripción: Permite validar las credenciales del usuario y devuelve un mensaje de bienvenida con el nombre del usuario y su rol.

Cuerpo (JSON):

JSON
{
"email": "luis@correo.com",
"password": "123456"
} 2. Administración de Información (CRUD)

Nombre: Listar Alojamientos

URL: /alojamientos

Método: GET

Descripción: Obtiene la lista completa de todos los alojamientos registrados en la base de datos.

3. Acción del Negocio

Nombre: Agendar Reserva

URL: /reservas

Método: POST

Descripción: Registra una nueva reserva vinculando un usuario con una habitación específica en fechas determinadas. El estado inicial es PENDIENTE.

Cuerpo (JSON):

JSON
{
"usuario_id": 1,
"habitacion_id": 1,
"fecha_entrada": "2026-04-15",
"fecha_salida": "2026-04-20"
} 4. Cambio de Estado

Nombre: Confirmar Reserva

URL: /reservas/:id/confirmar

Método: PATCH

Descripción: Permite a un administrador cambiar el estado de una reserva de "PENDIENTE" a "CONFIRMADA".

🛠️ Instalación y Ejecución
Clonar el repositorio.

Ejecutar npm install para instalar las dependencias (Express, PG, Cors, Dotenv).

Configurar el archivo .env con las credenciales de PostgreSQL.

Iniciar el servidor con el comando: node index.js.

El servidor estará disponible en: http://localhost:3000.

✅ Checklist de Pruebas (Postman)
Se han realizado pruebas exitosas en Postman verificando los códigos de respuesta 200 OK y 201 Created, asegurando la persistencia de datos en la base de datos PostgreSQL.
