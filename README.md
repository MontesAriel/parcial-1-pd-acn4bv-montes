# 🏆 LigaPro – Gestor de ligas amateur

**LigaPro** es una aplicación web pensada para la **gestión completa de ligas de fútbol amateur**, dirigida a clubes, equipos y organizadores que buscan una plataforma simple pero potente para administrar sus competencias.

- Crear ligas personalizadas  
- Gestionar equipos y jugadores  
- Usar ligas existentes como *Premier League*, *La Liga* o *Serie A* 

## 👤 Tipos de usuarios y funcionalidades previstas

El proyecto contempla diferentes perfiles de usuarios, cada uno con roles y permisos específicos:

| Usuario        | Funcionalidades principales |
|---------------|----------------------------|
| 🧑‍💼 Cliente   | Crear ligas y equipos propios |
| ⚽ DT          | Crear equipo, jugadores y formaciones; usar equipos existentes no asignados a una liga |
| 🧑‍🔧 Jugador  | Consultar la liga en la que participa, equipos, tabla, fixture y detalles de partidos |
| 🛠️ Admin      | Panel de administración completo: ligas, usuarios, equipos, contenido general |

---

### 🧰 Funcionalidades desarrolladas hasta el momento

En esta primera entrega del proyecto, se desarrolló la pantalla principal del sistema (index.html), que funciona como base del gestor y demuestra el flujo general de datos:

### ✅ Funcionalidades implementadas:

📡 Consumo de API externa (api.football-data.org) para obtener ligas reales.

🧪 Clase Liga con constructor y método render() para generar dinámicamente las tarjetas de ligas.

🧠 Uso de async/await para el consumo de datos asíncronos.

🔁 Interacción con el DOM: renderizado dinámico de ligas en la interfaz.

🔎 Buscador con filtrado en tiempo real (por nombre o país).

🧑‍💻 Formulario para crear nuevas ligas manualmente desde el frontend.

🗑️ Eliminación de ligas con confirmación (callback).

✏️ Edición básica de ligas existentes.

💾 Persistencia de información en localStorage: las ligas se guardan localmente y permanecen al recargar la página.

🖱️ Eventos DOM (click, keyup, submit) para distintas acciones.

🧰 Código estructurado con buenas prácticas: separación por responsabilidades, nombres descriptivos, comentarios.

🎨 Estilo básico con CSS para la interfaz.

## 📂 Estructura del proyecto

src/
├─ controllers/           # (vacío) - reservado para controladores futuros
├─ models/                # (vacío) - reservado para modelos del sistema
├─ public/
│  ├─ css/
│  │   └─ styles.css      # Estilos principales
│  ├─ images/             # Recursos estáticos
│  └─ js/
│      ├─ Liga.js         # Clase Liga
│      └─ main.js         # Lógica principal de frontend
├─ routes/                # (vacío) - reservado para rutas futuras
├─ services/
│  └─ ligas.js            # Consumo de API externa de ligas
├─ views/
│  └─ index.html          # Página principal del proyecto
├─ app.js                 # (reservado para futura lógica principal)
└─ server.js              # Servidor HTTP en Node.js nativo


## 🚀Cómo ejecutar el proyecto

Clonar el repositorio desde GitHub

git clone https://github.com/MontesAriel/parcial-1-pd-acn4bv-montes


Ejecutar el servidor

node src/server.js


Abrir en el navegador

http://localhost:3000


## Flujo actual de uso

El usuario ingresa a la página principal.

La aplicación carga automáticamente las ligas disponibles desde la API externa o desde localStorage.

El usuario puede buscar ligas por nombre o país.

Toda la información persiste en el navegador gracias a localStorage.

## 🧭 Próximos pasos

Implementación del sistema de usuarios y roles (cliente, DT, jugador, admin).

CRUD equipos.

CRUD jugadores.

CRUD ligas.

Pantallas adicionales: gestión de equipos, fixture, estadísticas, panel admin.

Persistencia en base de datos (MySQL).

API REST interna para administrar datos desde el backend.

## ✨ Autor

Proyecto desarrollado por:

👨‍💻 Ariel Montes