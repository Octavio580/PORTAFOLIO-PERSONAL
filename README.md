# Portafolio · Alexander Octavio Molina Gonzalez

Página personal con mis proyectos. Es un sitio estático (HTML, CSS y JavaScript, sin frameworks), listo para GitHub Pages.

## Lo que trae

- **Mapa de dominios en horizontal**: la página no se lee de arriba a abajo. Son siete dominios uno al lado del otro (Origen, Cronista, Arsenal, Reinos, Oráculo, Embajada y Trono) que se recorren con la rueda del mouse, las flechas del teclado, deslizando en el celular o tocando el mapa de abajo
- Estética de sala del trono: mármol blanco, oro metálico, celosía dorada, anillos de runas que giran y tipografía Cinzel
- Tema mármol (claro) y obsidiana (oscuro)
- Pantalla de arranque con anillo de runas
- **El Trono**: el último dominio muestra la imagen `img/trono.jpg` si existe; si no, se ve el respaldo dorado del trono
- Música de fondo que arranca sola (o con la primera interacción si el navegador la bloquea): suena `musica/fondo.mp3` si existe, si no, un ambiente sintetizado
- Proyectos con filtros y ventana de detalles, terminal del Oráculo (`ayuda`, `mapa`, `ir 4`, `trono`, `chiste`, `fiesta`…), formulario de contacto y código Konami

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | Estructura de la página |
| `estilo.css` | Estilos y temas |
| `proyectos.js` | **Tus proyectos.** Aquí agregas, quitas o editas proyectos |
| `app.js` | Toda la interactividad |

## Poner tu imagen en el Trono

Sube una imagen con el nombre `trono.jpg` a la carpeta `img/` del repositorio.

## Agregar un proyecto

Abre `proyectos.js`, copia un bloque `{ ... }` y cambia los datos. Si quieres una captura en vez del emoji, guarda la imagen en una carpeta `img/` y pon `imagen: "img/mi-proyecto.png"`.

## Publicar en GitHub Pages

1. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
2. La dirección queda: `https://octavio580.github.io/PORTAFOLIO-PERSONAL/`.
