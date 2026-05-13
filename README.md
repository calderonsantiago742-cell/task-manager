# Fabricsoft - Task Manager (Prueba Técnica)

Aplicación sencilla de gestión de tareas desarrollada con React y Vite. Desarrollada para ser rápida, eficiente y fácil de usar.

## Instrucciones para ejecutar el proyecto

Para correr este proyecto en tu entorno local, sigue estos pasos:

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/fabricsoftmx/concursofabric.git](https://github.com/fabricsoftmx/concursofabric.git)
   
2. Navega al directorio del proyecto:
    cd concursofabric

3. Instala las dependencias necesarias:
    npm install

4. Inicia el servidor de desarrollo:
    npm run dev

5. Abre tu navegador en la ruta indicada (por defecto `http://localhost:5173/`).

## Decisiones técnicas tomadas

* **Vite como Bundler:** Se eligió Vite en lugar de Create React App por su extrema rapidez en el tiempo de inicio del servidor y la compilación, mejorando la experiencia de desarrollo.
* **React Hooks (useState y useEffect):** Se utilizó `useState` para manejar el estado local de las tareas y el input. Se implementó `useEffect` para sincronizar el estado de la aplicación con el almacenamiento del navegador.
* **Persistencia con LocalStorage:** Para cumplir con el requisito de persistencia de forma ágil y sin depender de servicios externos, se utilizó la API nativa de LocalStorage. Esto permite que los datos sobrevivan a recargas de página simulando una base de datos local.
* **Renderizado Condicional y Estilos en Línea:** Para mantener el proyecto contenido y enfocado en la lógica (dado el límite de tiempo), se optó por un diseño minimalista con estilos en línea, aplicando renderizado condicional para el estado visual de las tareas completadas (tachado y cambio de color).

## Qué mejoraría con más tiempo

Si dispusiera de más tiempo para esta prueba, implementaría las siguientes mejoras:

1. **Testing (Pruebas Unitarias):** Agregaría pruebas unitarias con herramientas como Vitest y React Testing Library para asegurar que las funciones principales (agregar, eliminar, completar) no presenten fallos a medida que la app crezca.
2. **Estilos escalables:** Migraría los estilos en línea a **Tailwind CSS** o *CSS Modules* para tener un diseño más robusto, responsivo y mantenible.
3. **Backend Real:** Reemplazaría LocalStorage por una base de datos real consumida a través de una API REST (ej. Node.js + Express) o un servicio como Firebase.
4. **Validaciones robustas y UX:** Agregaría notificaciones visuales (Toasts) al realizar acciones (agregar, eliminar) y validaciones más estrictas en el formulario usando librerías como React Hook Form.