# Task Tracker CLI

Una herramienta sencilla de línea de comandos para gestionar tus tareas diarias, desarrollada en **TypeScript** y **Node.js**.

## 🚀 Características

- Añadir nuevas tareas.
- Listar tareas por estado (Pendientes, En Proceso, Terminadas).
- Actualizar descripciones de tareas.
- Eliminar tareas.
- Cambiar el estado de las tareas fácilmente.
- Almacenamiento local persistente en un archivo JSON.

## 🛠️ Requisitos

- [Node.js](https://nodejs.org/) instalado.
- [npm](https://www.npmjs.com/) (incluido con Node.js).

## 📥 Instalación

1. Clona el repositorio:

   ```bash
   git clone <url-del-repositorio>
   cd task-tracker
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

## 📖 Uso

Para ejecutar la aplicación, utiliza `npx ts-node index.ts` seguido del comando deseado:

### Comandos disponibles:

| Comando            | Descripción                | Ejemplo                                             |
| :----------------- | :------------------------- | :-------------------------------------------------- |
| `add`              | Añade una nueva tarea      | `npx ts-node index.ts add "Comprar pan"`            |
| `listar`           | Muestra todas las tareas   | `npx ts-node index.ts listar`                       |
| `listarToDo`       | Muestra tareas pendientes  | `npx ts-node index.ts listarToDo`                   |
| `listarEnProceso`  | Muestra tareas en progreso | `npx ts-node index.ts listarEnProceso`              |
| `listarTerminados` | Muestra tareas finalizadas | `npx ts-node index.ts listarTerminados`             |
| `updateTask`       | Actualiza una tarea por ID | `npx ts-node index.ts updateTask <id> "Nueva desc"` |
| `deleteTask`       | Elimina una tarea por ID   | `npx ts-node index.ts deleteTask <id>`              |
| `mark-in-progress` | Marca como "En proceso"    | `npx ts-node index.ts mark-in-progress <id>`        |
| `mark-done`        | Marca como "Terminada"     | `npx ts-node index.ts mark-done <id>`               |

## 📂 Estructura del Proyecto

- `index.ts`: Punto de entrada y manejo de argumentos CLI.
- `taskManager.ts`: Lógica de negocio para la gestión de tareas.
- `types.ts`: Definición de interfaces y tipos.
- `tasks.json`: Archivo persistente de datos.

---
https://roadmap.sh/projects/task-tracker
Desarrollado con ❤️ para mejorar la productividad.
