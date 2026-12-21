/*
 * Tus proyectos. Para agregar uno nuevo, copia un bloque { ... } y cambia los datos.
 * - categoria: "web", "escritorio" o "academico" (se usa en los filtros)
 * - demo: deja "" si no tiene página publicada
 * - imagen: ruta opcional a una captura, por ejemplo "img/mesa360.png"
 */
const PROYECTOS = [
  {
    id: "simulador-avl",
    titulo: "Simulador de Árbol AVL",
    icono: "🌳",
    categoria: "escritorio",
    anio: "2026",
    imagen: "img/simulador-avl.jpg",
    resumen:
      "Simulador visual en Java que dibuja el árbol AVL paso a paso: inserta, busca y elimina nodos mostrando cada rotación y su factor de equilibrio.",
    detalle: [
      "Dibuja el árbol con el factor de equilibrio (FE) de cada nodo y colorea los nodos nuevos, rotados, visitados y encontrados.",
      "Explica cada operación: el camino recorrido, el desbalance detectado y la rotación aplicada (simple o doble).",
      "Muestra en vivo nodos, hojas, altura, menor y mayor, además de los recorridos preorden, inorden, postorden y por niveles.",
      "Botón Deshacer con una pila de copias del árbol e historial de operaciones guardado en una cola, ambos con TADs propios.",
      "Valida la entrada: rechaza decimales, letras, duplicados y números fuera del rango de int.",
      "Proyecto en equipo (Grupo 6) con Steven Loja, Saad Benítez y Juan Saenz.",
    ],
    tecnologias: ["Java", "Swing", "MVC", "Estructuras de datos", "NetBeans"],
    repo: "",
    demo: "",
  },
  {
    id: "hoteles",
    titulo: "Sistema de Gestión Hotelera",
    icono: "🏨",
    categoria: "escritorio",
    anio: "2025–2026",
    resumen:
      "Aplicación de escritorio en Java con MySQL para administrar hoteles: habitaciones, clientes, reservas, check-in, check-out, facturas y reportes.",
    detalle: [
      "Módulos para hoteles, habitaciones, clientes, empleados (recepcionistas y personal de limpieza), reservas, check-in y check-out.",
      "Inicio de sesión, información general y políticas de cada hotel.",
      "Facturas y reportes en PDF (clientes, empleados, habitaciones, hoteles y reservas) hechos con JasperReports.",
      "Base de datos MySQL con 11 tablas, diseñada en MySQL Workbench, y acceso a datos con clases DAO.",
      "Interfaz Swing con selector de fechas JCalendar, organizada en capas: Entidades, Datos, Controladores y Presentación.",
    ],
    tecnologias: ["Java", "Swing", "MySQL", "JasperReports", "Maven", "NetBeans"],
    repo: "",
    demo: "",
  },
  {
    id: "mesa360",
    titulo: "MESA360 · Menú QR para todos",
    icono: "🍽️",
    categoria: "web",
    anio: "2026",
    resumen:
      "Menú digital por QR que se adapta a quien lo lee: letra grande, alto contraste, lectura en voz alta y llamado al mesero sin hablar.",
    detalle: [
      "Prototipo académico de la Universidad Técnica de Machala (Herramientas para el diseño gráfico).",
      "Incluye el menú del cliente (bienvenida, menú, pedido, confirmación) y un panel del restaurante para ver llamados y pedidos.",
      "Cada mesa tiene su propio código QR en SVG y PNG listo para imprimir.",
      "Los tokens de diseño usan los mismos nombres que las variables de Figma.",
    ],
    tecnologias: ["HTML", "CSS", "JavaScript", "Figma", "Accesibilidad"],
    repo: "https://github.com/Octavio580/mesa360",
    demo: "https://octavio580.github.io/mesa360/",
  },
  {
    id: "votacion",
    titulo: "Sistema de Votación Electrónica",
    icono: "🗳️",
    categoria: "escritorio",
    anio: "2025",
    resumen:
      "Aplicación de escritorio en Java para gestionar un proceso electoral completo: votantes, candidatos, votos y administración.",
    detalle: [
      "Arquitectura MVC: paquetes Modelo, Vista y Controlador, con DAOs para candidatos, votantes, votos y configuración.",
      "Interfaz gráfica con JFrame: inicio de sesión, registro, panel de administración, configuración y votación.",
      "Generación de carnet de votación, de claves y de correos para los votantes.",
      "Persistencia de datos en archivos CSV (candidatos, votantes y votos).",
    ],
    tecnologias: ["Java", "Swing / JFrame", "MVC", "CSV", "NetBeans"],
    repo: "https://github.com/Octavio580/SISTEMA-DE-VOTACION-ELECTRONICA",
    demo: "",
  },
  {
    id: "semiprueba",
    titulo: "SemiPrueba UTMACH",
    icono: "🧠",
    categoria: "web",
    anio: "2025",
    resumen:
      "Simulador del examen de admisión a la UTMACH con cronómetro, preguntas de opción múltiple y puntaje final.",
    detalle: [
      "Bloques de razonamiento lógico, verbal, abstracto y numérico.",
      "Cronómetro de 50 minutos que cierra la prueba al agotarse el tiempo.",
      "Pantallas de bienvenida, prueba y resultados, con opción de volver a intentar.",
    ],
    tecnologias: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Octavio580/Web",
    demo: "",
  },
  {
    id: "engineeringtec",
    titulo: "BodyTec · Primeros pasos en GitHub Pages",
    icono: "🚀",
    categoria: "academico",
    anio: "2025",
    resumen:
      "Mi primera página publicada con GitHub Pages: el punto de partida para todo lo que vino después.",
    detalle: [
      "Página de prueba para aprender a publicar sitios estáticos gratis con GitHub Pages.",
    ],
    tecnologias: ["HTML", "GitHub Pages"],
    repo: "https://github.com/Octavio580/EngineeringTec",
    demo: "",
  },
];
