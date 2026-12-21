# Portafolio · Alexander Octavio Molina Gonzalez

Página personal con mis proyectos. Es un sitio estático (HTML, CSS y JavaScript, sin frameworks), listo para GitHub Pages.

## Lo que trae

- Estilo HUD futurista: interfaz holográfica con anillos animados, brillo neón, líneas de escaneo y pantalla de arranque
- Música de fondo con botón para encender/apagar: si existe `musica/fondo.mp3` suena esa canción; si no, un ambiente sci-fi sintetizado en el navegador
- Tema claro / oscuro que se recuerda entre visitas
- Fondo de partículas que reacciona al mouse y luz que sigue el cursor
- Texto que se escribe solo en la portada
- Proyectos con filtros (Web, Escritorio, Académicos) y ventana de detalles
- Terminal interactiva (`ayuda`, `proyectos`, `abrir 1`, `chiste`, `cafe`, `fiesta`…) con historial y autocompletado con Tab
- Formulario de contacto que abre el correo con el mensaje listo y botón para copiar el correo
- Contadores animados, aparición al hacer scroll, barra de progreso de lectura
- Código Konami escondido 🎮
- Responsive y respeta "reducir movimiento" del sistema

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | Estructura de la página |
| `estilo.css` | Estilos y temas |
| `proyectos.js` | **Tus proyectos.** Aquí agregas, quitas o editas proyectos |
| `app.js` | Toda la interactividad |

## Agregar un proyecto

Abre `proyectos.js`, copia un bloque `{ ... }` y cambia los datos. Si quieres una captura en vez del emoji, guarda la imagen en una carpeta `img/` y pon `imagen: "img/mi-proyecto.png"`.

## Publicar en GitHub Pages

1. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
2. La dirección queda: `https://octavio580.github.io/PORTAFOLIO-PERSONAL/`.
