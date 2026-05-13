# Fabricsoft - Task Manager (Prueba Técnica)

Aplicación de gestión de tareas desarrollada con React y Vite. Diseñada bajo principios de Clean Code, con separación de responsabilidades, modularidad y enfoque en la experiencia de usuario (UX).

## Instrucciones para ejecutar el proyecto

Para correr este proyecto en tu entorno local, sigue estos pasos:

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/fabricsoftmx/concursofabric.git](https://github.com/fabricsoftmx/concursofabric.git)

2. Navega al directorio del proyecto:
    cd concursofabric

3. Instala las dependencias necesarias:
   ```bash
   npm install

4. Inicia el servidor de desarrollo:
    npm run dev

5. Abre tu navegador en la ruta indicada (por defecto `http://localhost:5173/`).

## Decisiones técnicas tomadas

* **Vite como Bundler:** Elegí Vite por su extrema rapidez en el tiempo de inicio del servidor y la compilación, mejorando considerablemente la experiencia de desarrollo.
* **Custom Hook y Clean Architecture:** Extraje toda la lógica de negocio (manejo de estado, filtros y persistencia) a un hook personalizado (`useTasks`). Esto mantiene el componente principal limpio y respeta el principio de responsabilidad única.
* **Componentización:** Dividí la interfaz en componentes funcionales e independientes (`TaskForm`, `TaskList`, `TaskItem`, `TaskFilter`), inyectando dependencias mediante *props*.
* **Persistencia segura (LocalStorage):** Implementé `useEffect` con validación de carga inicial para asegurar que los datos guardados en la memoria del navegador no se sobrescriban al recargar la página.
* **Experiencia de Usuario (UX) y Estados Derivados:** Implementé un sistema de filtrado (Todas, Pendientes, Completadas) que calcula el estado derivado sin mutar el arreglo original. Además, se limitó la altura de la lista con un scroll dinámico para mantener la interfaz estilo "Widget" intacta, y se agregó una función masiva para limpiar tareas completadas.

## Qué mejoraría con más tiempo

Si dispusiera de más tiempo para esta prueba, implementaría las siguientes mejoras:

1. **Testing (Pruebas Unitarias):** Agregaría pruebas con herramientas como Vitest y React Testing Library para asegurar que las funciones principales y el Custom Hook no presenten fallos al escalar.
2. **Estilos escalables:** Migraría los estilos en línea a **Tailwind CSS** o usaría *Styled Components* para tener un diseño aún más robusto y mantenible.
3. **Backend Real:** Reemplazaría LocalStorage por una base de datos real consumida a través de una API REST (ej. Node.js + Express) o un servicio Serverless como Firebase/Supabase.
4. **Drag & Drop:** Implementaría la librería `dnd-kit` para permitir al usuario reordenar sus tareas arrastrándolas libremente.