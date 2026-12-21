(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CORREO = "octaviomolina580@gmail.com";

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("visible"), 2200);
  }

  /* ---------- Tema ---------- */
  function cambiarTema(forzado) {
    const raiz = document.documentElement;
    const nuevo = forzado || (raiz.dataset.tema === "oscuro" ? "claro" : "oscuro");
    raiz.dataset.tema = nuevo;
    localStorage.setItem("tema", nuevo);
    return nuevo;
  }
  $("#btnTema").addEventListener("click", () => cambiarTema());

  /* ---------- El mundo horizontal: dominios uno al lado del otro ---------- */
  const mundo = $("#mundo");
  const dominios = $$(".dominio", mundo);
  const barra = $("#barraProgreso");
  const etiqueta = $("#dominioActual");
  const enlacesMapa = $$("#mapaLista a");
  const flechaIzq = $("#flechaIzq"), flechaDer = $("#flechaDer");
  let indiceActual = -1;

  function indiceVisible() { return Math.round(mundo.scrollLeft / mundo.clientWidth); }
  function irA(i) {
    i = Math.max(0, Math.min(dominios.length - 1, i));
    mundo.scrollTo({ left: i * mundo.clientWidth, behavior: sinMovimiento ? "auto" : "smooth" });
  }
  function alViajar() {
    const max = mundo.scrollWidth - mundo.clientWidth;
    barra.style.width = (max > 0 ? (mundo.scrollLeft / max) * 100 : 0) + "%";
    const i = indiceVisible();
    if (i === indiceActual) return;
    indiceActual = i;
    etiqueta.textContent = dominios[i].dataset.nombre;
    enlacesMapa.forEach((a, k) => a.classList.toggle("activo", k === i));
    flechaIzq.disabled = i === 0;
    flechaDer.disabled = i === dominios.length - 1;
    try { history.replaceState(null, "", "#" + dominios[i].id); } catch (e) {}
  }
  mundo.addEventListener("scroll", alViajar, { passive: true });

  // Cualquier enlace interno (#proyectos, #contacto…) viaja de lado
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const destino = dominios.findIndex((d) => "#" + d.id === a.getAttribute("href"));
    if (destino < 0) return;
    e.preventDefault();
    irA(destino);
  });
  flechaIzq.addEventListener("click", () => irA(indiceActual - 1));
  flechaDer.addEventListener("click", () => irA(indiceActual + 1));

  // La rueda del mouse mueve el mundo de lado, salvo que el dominio tenga más contenido abajo
  let ultimaRueda = 0;
  mundo.addEventListener("wheel", (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const d = dominios[indiceActual];
    const puedeBajar = d.scrollTop + d.clientHeight < d.scrollHeight - 2;
    const puedeSubir = d.scrollTop > 2;
    if ((e.deltaY > 0 && puedeBajar) || (e.deltaY < 0 && puedeSubir)) return;
    e.preventDefault();
    const ahora = performance.now();
    if (ahora - ultimaRueda < 650 || Math.abs(e.deltaY) < 4) return;
    ultimaRueda = ahora;
    irA(indiceActual + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  // Teclado: flechas, AvPág/RePág, Inicio/Fin
  addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, textarea, dialog")) return;
    const pasos = { ArrowRight: 1, ArrowLeft: -1, PageDown: 1, PageUp: -1 };
    if (e.key in pasos) { e.preventDefault(); irA(indiceActual + pasos[e.key]); }
    else if (e.key === "Home") irA(0);
    else if (e.key === "End") irA(dominios.length - 1);
  });

  // Entrar directo a un dominio desde un enlace (#proyectos, por ejemplo)
  (function () {
    const k = dominios.findIndex((d) => "#" + d.id === location.hash);
    if (k > 0) requestAnimationFrame(() => mundo.scrollTo({ left: k * mundo.clientWidth, behavior: "auto" }));
  })();
  addEventListener("resize", () => mundo.scrollTo({ left: Math.max(0, indiceActual) * mundo.clientWidth, behavior: "auto" }));
  alViajar();

  /* ---------- El Trono: muestra img/trono.jpg si existe ---------- */
  (function () {
    const img = $("#tronoImg");
    img.addEventListener("load", () => { img.hidden = false; $("#tronoFigura").classList.add("con-imagen"); });
    img.src = "img/trono.jpg";
  })();

  /* ---------- Texto que se escribe solo ---------- */
  const frases = [
    "Desarrollador de Software",
    "Estudiante de TI",
    "Java & sistemas empresariales",
    "Diseño de interfaces accesibles",
    "Futuro fundador de una empresa tech 🚀",
  ];
  const escritura = $("#escritura");
  if (sinMovimiento) {
    escritura.textContent = frases[0];
  } else {
    let fi = 0, ci = 0, borrando = false;
    (function teclear() {
      const f = frases[fi];
      escritura.textContent = f.slice(0, ci);
      let espera = borrando ? 35 : 70;
      if (!borrando && ci === f.length) { borrando = true; espera = 1600; }
      else if (borrando && ci === 0) { borrando = false; fi = (fi + 1) % frases.length; espera = 300; }
      ci += borrando ? -1 : 1;
      setTimeout(teclear, espera);
    })();
  }

  /* ---------- Proyectos ---------- */
  const grid = $("#gridProyectos");
  function crear(tag, clase, texto) {
    const el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }
  function enlace(href, texto, clase) {
    const a = crear("a", clase, texto);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }
  function tags(lista) {
    const c = crear("div", "tags");
    lista.forEach((t) => c.appendChild(crear("span", "tag", t)));
    return c;
  }

  PROYECTOS.forEach((p) => {
    const card = crear("article", "proyecto revelar");
    card.dataset.categoria = p.categoria;
    card.tabIndex = 0;
    card.setAttribute("aria-label", "Ver detalles de " + p.titulo);

    const portada = crear("div", "proyecto-portada");
    if (p.imagen) {
      const img = crear("img");
      img.src = p.imagen; img.alt = ""; img.loading = "lazy";
      portada.appendChild(img);
    } else {
      portada.appendChild(crear("span", "emoji", p.icono));
    }
    portada.appendChild(crear("span", "proyecto-anio", p.anio));

    const cuerpo = crear("div", "proyecto-cuerpo");
    cuerpo.appendChild(crear("h3", "", p.titulo));
    cuerpo.appendChild(crear("p", "", p.resumen));
    cuerpo.appendChild(tags(p.tecnologias));
    const links = crear("div", "proyecto-links");
    if (p.repo) links.appendChild(enlace(p.repo, "Código →"));
    if (p.demo) links.appendChild(enlace(p.demo, "Demo en vivo ↗"));
    cuerpo.appendChild(links);

    card.append(portada, cuerpo);
    card.addEventListener("click", (e) => { if (!e.target.closest("a")) abrirModal(p); });
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target === card) abrirModal(p); });
    grid.appendChild(card);
  });

  $$(".filtro").forEach((b) =>
    b.addEventListener("click", () => {
      $$(".filtro").forEach((x) => x.classList.toggle("activo", x === b));
      const f = b.dataset.filtro;
      $$(".proyecto", grid).forEach((c) => c.classList.toggle("oculto", f !== "todos" && c.dataset.categoria !== f));
    })
  );

  const modal = $("#modal");
  function abrirModal(p) {
    const ic = $("#modalIcono");
    ic.replaceChildren();
    if (p.imagen) {
      const img = crear("img", "modal-img");
      img.src = p.imagen; img.alt = "Captura de " + p.titulo;
      ic.appendChild(img);
    } else ic.textContent = p.icono;
    $("#modalTitulo").textContent = p.titulo;
    $("#modalAnio").textContent = p.anio;
    const ul = $("#modalDetalle");
    ul.replaceChildren(...p.detalle.map((d) => crear("li", "", d)));
    $("#modalTags").replaceWith(Object.assign(tags(p.tecnologias), { id: "modalTags" }));
    const l = $("#modalLinks");
    l.replaceChildren();
    if (p.repo) l.appendChild(enlace(p.repo, "Ver código", "btn btn-secundario"));
    if (p.demo) l.appendChild(enlace(p.demo, "Abrir demo ↗", "btn btn-primario"));
    modal.showModal();
  }
  $("#modalCerrar").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  /* ---------- Aparecer al hacer scroll + contadores ---------- */
  function contar(el) {
    const fin = Number(el.dataset.contar);
    const suf = el.dataset.sufijo || "";
    if (sinMovimiento) { el.textContent = fin + suf; return; }
    const t0 = performance.now();
    (function paso(t) {
      const k = Math.min((t - t0) / 1200, 1);
      el.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3))) + suf;
      if (k < 1) requestAnimationFrame(paso);
    })(t0);
  }
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visto");
      $$("[data-contar]", e.target).concat(e.target.matches("[data-contar]") ? [e.target] : []).forEach(contar);
      obs.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".revelar").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    obs.observe(el);
  });

  /* ---------- Tarjetas que se inclinan con el mouse ---------- */
  if (!sinMovimiento) {
    $$(".inclinar").forEach((c) => {
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      });
      c.addEventListener("mouseleave", () => (c.style.transform = ""));
    });
  }

  /* ---------- Fondo de partículas conectadas ---------- */
  const canvas = $("#fondo");
  const ctx = canvas.getContext("2d");
  const luz = $("#cursorLuz");
  let puntos = [], W = 0, H = 0, raton = { x: -999, y: -999 };
  function color() { return getComputedStyle(document.documentElement).getPropertyValue("--primario").trim() || "#38bdf8"; }
  function redimensionar() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(90, Math.floor((W * H) / 16000));
    puntos = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    }));
  }
  function dibujar() {
    ctx.clearRect(0, 0, W, H);
    const c = color();
    ctx.fillStyle = c; ctx.strokeStyle = c;
    for (const p of puntos) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - raton.x, dy = p.y - raton.y, d = Math.hypot(dx, dy);
      if (d < 120 && d > 0) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; }
      ctx.globalAlpha = 0.5;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < puntos.length; i++) {
      for (let j = i + 1; j < puntos.length; j++) {
        const a = puntos[i], b = puntos[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.globalAlpha = (1 - d / 130) * 0.22;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    if (!sinMovimiento) requestAnimationFrame(dibujar);
  }
  addEventListener("resize", redimensionar);
  addEventListener("mousemove", (e) => {
    raton = { x: e.clientX, y: e.clientY };
    luz.style.left = e.clientX + "px"; luz.style.top = e.clientY + "px";
  });
  redimensionar();
  dibujar();

  /* ---------- Copiar correo ---------- */
  $("#copiarCorreo").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(CORREO); toast("📋 Correo copiado"); }
    catch { location.href = "mailto:" + CORREO; }
  });

  /* ---------- Formulario (abre el correo) ---------- */
  $("#formContacto").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const cuerpo = d.get("mensaje") + "\n\n— " + d.get("nombre");
    location.href = "mailto:" + CORREO + "?subject=" + encodeURIComponent(d.get("asunto")) + "&body=" + encodeURIComponent(cuerpo);
    toast("✉️ Abriendo tu correo…");
  });

  /* ---------- Confeti ---------- */
  function confeti() {
    if (sinMovimiento) return toast("🎉 ¡Fiesta!");
    const colores = ["#38bdf8", "#f59e0b", "#34d399", "#f472b6", "#a78bfa", "#facc15"];
    for (let i = 0; i < 120; i++) {
      const c = document.createElement("div");
      c.className = "confeti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = colores[i % colores.length];
      c.style.animationDuration = 2 + Math.random() * 2.5 + "s";
      c.style.animationDelay = Math.random() * 0.6 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 5500);
    }
  }


  /* ---------- Pantalla de arranque ---------- */
  (function () {
    const capa = $("#arranque");
    const log = $("#arranqueLog");
    let visto = false;
    try { visto = sessionStorage.getItem("arranque") === "1"; } catch (e) {}
    if (visto || sinMovimiento) { capa.remove(); return; }
    const lineas = [
      "> Abriendo las puertas del mundo…",
      "> Cargando módulos: java · sql · web ……… OK",
      "> Grabando runas en el código ……… OK",
      "> Ubicación: Santa Rosa, El Oro, EC ……… OK",
      "> Reinos conquistados: " + PROYECTOS.length,
      "> Bienvenido. Los siete dominios te esperan.",
    ];
    let i = 0, terminado = false;
    function cerrar() {
      if (terminado) return;
      terminado = true;
      try { sessionStorage.setItem("arranque", "1"); } catch (e) {}
      capa.classList.add("fuera");
      setTimeout(() => capa.remove(), 700);
    }
    (function siguiente() {
      if (terminado) return;
      if (i < lineas.length) { log.textContent += lineas[i++] + "\n"; setTimeout(siguiente, 380); }
      else setTimeout(cerrar, 600);
    })();
    capa.addEventListener("click", cerrar);
    addEventListener("keydown", cerrar, { once: true });
  })();

  /* ---------- Datos del HUD ---------- */
  (function () {
    const hora = $("#hudHora"), cpu = $("#hudCpu");
    if (!hora) return;
    function tic() {
      hora.textContent = new Date().toLocaleTimeString("es-EC", { timeZone: "America/Guayaquil", hour: "2-digit", minute: "2-digit", second: "2-digit" });
      cpu.textContent = 90 + Math.floor(Math.random() * 10) + "%";
    }
    tic(); setInterval(tic, 1000);
  })();

  /* ---------- Música de fondo (sintetizada en el navegador, sin archivos) ---------- */
  const Musica = (function () {
    let ctx, maestro, filtro, timer, paso = 0, proximo = 0, sonando = false;
    const BPM = 84, CORCHEA = 60 / BPM / 2;
    // Progresión: Dm9 – Bbmaj7 – Fmaj7 – C6 (dos compases cada una)
    const acordes = [
      [50, 57, 60, 64, 65], [46, 53, 57, 62, 65], [41, 53, 57, 60, 64], [48, 55, 60, 64, 69],
    ];
    const arpegio = [0, 2, 3, 4, 3, 2, 1, 2];
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

    function reverb() {
      const len = ctx.sampleRate * 3.5, buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
      }
      const r = ctx.createConvolver(); r.buffer = buf; return r;
    }
    function iniciarGrafo() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      maestro = ctx.createGain(); maestro.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      const rev = reverb(), mojado = ctx.createGain(); mojado.gain.value = 0.45;
      filtro = ctx.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.value = 900; filtro.Q.value = 4;
      const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
      lfo.frequency.value = 0.07; lfoG.gain.value = 500; lfo.connect(lfoG).connect(filtro.frequency); lfo.start();
      filtro.connect(maestro); filtro.connect(rev); rev.connect(mojado).connect(maestro);
      maestro.connect(comp).connect(ctx.destination);
      // Eco para el arpegio
      Musica.eco = ctx.createDelay(1); Musica.eco.delayTime.value = CORCHEA * 3;
      const fb = ctx.createGain(); fb.gain.value = 0.35;
      Musica.eco.connect(fb).connect(Musica.eco); Musica.eco.connect(filtro);
    }
    function pad(notas, t, dur) {
      notas.forEach((n) => {
        [-6, 6].forEach((det) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = "sawtooth"; o.frequency.value = hz(n); o.detune.value = det;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(0.022, t + 1.2);
          g.gain.setValueAtTime(0.022, t + dur - 1);
          g.gain.linearRampToValueAtTime(0, t + dur + 0.6);
          o.connect(g).connect(filtro); o.start(t); o.stop(t + dur + 0.7);
        });
      });
      // Bajo sub
      const b = ctx.createOscillator(), bg = ctx.createGain();
      b.type = "sine"; b.frequency.value = hz(notas[0] - 12);
      bg.gain.setValueAtTime(0, t); bg.gain.linearRampToValueAtTime(0.12, t + 0.4);
      bg.gain.linearRampToValueAtTime(0, t + dur);
      b.connect(bg).connect(maestro); b.start(t); b.stop(t + dur + 0.1);
    }
    function pluck(n, t) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.value = hz(n + 12);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.connect(g); g.connect(filtro); g.connect(Musica.eco);
      o.start(t); o.stop(t + 0.55);
    }
    function programar() {
      while (proximo < ctx.currentTime + 0.25) {
        const compas = Math.floor(paso / 16) % acordes.length, ac = acordes[compas];
        if (paso % 16 === 0) pad(ac, proximo, CORCHEA * 16);
        if (paso >= 32) pluck(ac[arpegio[paso % 8]], proximo);
        proximo += CORCHEA; paso++;
      }
    }
    return {
      get sonando() { return sonando; },
      async alternar() {
        if (!ctx) iniciarGrafo();
        sonando = !sonando;
        const t = ctx.currentTime;
        maestro.gain.cancelScheduledValues(t);
        maestro.gain.setValueAtTime(maestro.gain.value, t);
        if (sonando) {
          await ctx.resume();
          proximo = ctx.currentTime + 0.1;
          maestro.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 2.5);
          clearInterval(timer); timer = setInterval(programar, 100); programar();
        } else {
          maestro.gain.linearRampToValueAtTime(0, t + 0.8);
          setTimeout(() => { if (!sonando) { clearInterval(timer); ctx.suspend(); } }, 900);
        }
        return sonando;
      },
    };
  })();
  /* Si existe musica/fondo.mp3 se usa esa canción; si no, suena el sintetizador. */
  const Cancion = (function () {
    const audio = new Audio("musica/fondo.mp3");
    audio.loop = true; audio.preload = "auto"; audio.volume = 0;
    let sonando = false, fade;
    function volumen(destino, ms) {
      clearInterval(fade);
      const inicio = audio.volume, t0 = performance.now();
      return new Promise((ok) => {
        fade = setInterval(() => {
          const k = Math.min((performance.now() - t0) / ms, 1);
          audio.volume = Math.max(0, Math.min(1, inicio + (destino - inicio) * k));
          if (k === 1) { clearInterval(fade); ok(); }
        }, 40);
      });
    }
    return {
      get sonando() { return sonando; },
      reset() { sonando = false; audio.pause(); },
      async alternar() {
        sonando = !sonando;
        if (sonando) {
          try { await audio.play(); } catch (e) { sonando = false; throw e; }
          volumen(0.45, 1500);
        } else {
          await volumen(0, 600);
          if (!sonando) audio.pause();
        }
        return sonando;
      },
    };
  })();
  let usarCancion = true;
  const Reproductor = {
    get sonando() { return usarCancion ? Cancion.sonando : Musica.sonando; },
    async alternar() {
      if (usarCancion) {
        try { return await Cancion.alternar(); }
        catch (e) { usarCancion = false; }
      }
      return Musica.alternar();
    },
  };

  const btnMusica = $("#btnMusica");
  async function alternarMusica() {
    try {
      const on = await Reproductor.alternar();
      btnMusica.setAttribute("aria-pressed", String(on));
      btnMusica.setAttribute("aria-label", on ? "Apagar música de fondo" : "Encender música de fondo");
      toast(on ? "♪ Música activada" : "♪ Música en pausa");
      return on;
    } catch (e) { toast("Tu navegador no permitió el audio"); return false; }
  }
  btnMusica.addEventListener("click", () => {
    alternarMusica().then((on) => { try { localStorage.setItem("musica", on ? "on" : "off"); } catch (e) {} });
  });

  /* Arranque automático: intenta sonar apenas carga la página. Si el navegador
     lo bloquea (política de autoplay), empieza con la primera interacción
     del visitante: un clic, un toque o una tecla en cualquier parte. */
  (function () {
    let pref = "on";
    try { pref = localStorage.getItem("musica") || "on"; } catch (e) {}
    if (pref === "off") return;
    const eventos = ["pointerdown", "keydown", "touchstart"];
    let hecho = false;
    function quitar() { eventos.forEach((ev) => removeEventListener(ev, alInteractuar, true)); }
    async function intentar(silencioso) {
      if (hecho || Reproductor.sonando) return true;
      try {
        if (usarCancion) { if (!(await Cancion.alternar())) return false; }
        else return false;
        hecho = true; quitar();
        btnMusica.setAttribute("aria-pressed", "true");
        btnMusica.setAttribute("aria-label", "Apagar música de fondo");
        if (!silencioso) toast("♪ Música activada");
        return true;
      } catch (e) {
        // Bloqueado o sin archivo: Cancion volvió a 'sonando = true'; lo dejamos en falso
        if (Cancion.sonando) Cancion.reset();
        return false;
      }
    }
    async function alInteractuar(e) {
      if (e.target.closest && e.target.closest("#btnMusica")) { quitar(); return; }
      if (await intentar(false)) return;
      if (!usarCancion || !hecho) {
        // Sin MP3: usa el sintetizador, que sí puede arrancar tras un gesto
        quitar(); hecho = true;
        usarCancion = false;
        await alternarMusica();
      }
    }
    eventos.forEach((ev) => addEventListener(ev, alInteractuar, true));
    intentar(true);
  })();

  /* ---------- Terminal ---------- */
  const salida = $("#termSalida");
  const entrada = $("#termEntrada");
  const cuerpoTerm = $("#termCuerpo");
  const historial = [];
  let hi = 0;
  function linea(texto, clase) {
    salida.appendChild(crear("div", clase || "", texto));
    cuerpoTerm.scrollTop = cuerpoTerm.scrollHeight;
  }
  const chistes = [
    "¿Por qué el programador usa lentes? Porque no podía C#. 🤓",
    "Hay 10 tipos de personas: las que entienden binario y las que no.",
    "Mi código funciona y no sé por qué. Mi código no funciona y no sé por qué. 🤷",
    "Un SQL entra a un bar, se acerca a dos mesas y pregunta: ¿puedo hacer un JOIN?",
    "¿Cuántos programadores hacen falta para cambiar un foco? Ninguno, es problema de hardware.",
  ];
  const comandos = {
    ayuda: () =>
      "Comandos disponibles:\n" +
      "  sobremi       quién soy\n" +
      "  mapa          los siete dominios\n" +
      "  ir <n>        viaja a un dominio\n" +
      "  trono         ve directo al Trono\n" +
      "  proyectos     lista de proyectos\n" +
      "  abrir <n>     detalles del proyecto n\n" +
      "  habilidades   mi stack\n" +
      "  contacto      cómo escribirme\n" +
      "  github        abre mi GitHub\n" +
      "  tema          cambia claro/oscuro\n" +
      "  chiste        un chiste de programadores\n" +
      "  cafe          ☕\n" +
      "  musica        enciende o apaga la música\n" +
      "  fiesta        🎉\n" +
      "  fecha         fecha y hora\n" +
      "  limpiar       limpia la pantalla",
    sobremi: () => "Alexander Octavio Molina Gonzalez\nEstudiante de TI · Santa Rosa, El Oro, Ecuador 🇪🇨\nMeta: tener mi propia empresa de tecnología.",
    proyectos: () => PROYECTOS.map((p, i) => `  [${i + 1}] ${p.titulo} (${p.anio})`).join("\n") + "\nUsa: abrir 1",
    abrir: (n) => {
      const p = PROYECTOS[Number(n) - 1];
      if (!p) return ["Uso: abrir <número>. Mira la lista con 'proyectos'.", "err"];
      abrirModal(p);
      return ["Abriendo " + p.titulo + "…", "ok"];
    },
    habilidades: () => "Lenguajes:   Java · SQL · HTML · CSS · JavaScript\nHerramientas: NetBeans · VS Code · Git · Figma\nConceptos:   MVC · DAO · Persistencia en CSV",
    contacto: () => "📧 " + CORREO + "\n💼 github.com/Octavio580",
    github: () => { open("https://github.com/Octavio580", "_blank", "noopener"); return ["Abriendo GitHub…", "ok"]; },
    tema: () => ["Tema cambiado a " + cambiarTema(), "ok"],
    chiste: () => chistes[Math.floor(Math.random() * chistes.length)],
    cafe: () => "    ( (\n     ) )\n  ........\n  |      |]\n  \\      /\n   `----'\nCafé servido. Ahora sí, a programar. ☕",
    fiesta: () => { confeti(); return ["🎉 ¡Que empiece la fiesta!", "ok"]; },
    fecha: () => new Date().toLocaleString("es-EC", { dateStyle: "full", timeStyle: "short" }),
    musica: () => { const antes = Reproductor.sonando; alternarMusica(); return [antes ? "♪ Apagando música…" : "♪ Encendiendo música…", "ok"]; },
    trono: () => { irA(dominios.length - 1); return ["Viajando al Trono…", "ok"]; },
    mapa: () => dominios.map((d, k) => "  " + (k + 1) + ". " + d.dataset.nombre).join("\n") + "\nUsa: ir <número>",
    ir: (n) => {
      const k = Number(n) - 1;
      if (!dominios[k]) return ["Uso: ir <1-" + dominios.length + ">", "err"];
      irA(k);
      return ["Viajando a " + dominios[k].dataset.nombre + "…", "ok"];
    },
    sudo: () => ["Buen intento, pana. No tienes permisos de root aquí 😏", "err"],
    hola: () => "¡Qué más, ñaño! Escribe 'ayuda' para ver qué puedo hacer.",
  };
  comandos.help = comandos.ayuda;
  comandos.clear = comandos.limpiar = () => { salida.replaceChildren(); return null; };
  comandos.ls = comandos.proyectos;
  comandos["música"] = comandos.musica;
  comandos.whoami = comandos.sobremi;

  function ejecutar(txt) {
    const limpio = txt.trim();
    linea("$ " + limpio, "cmd");
    if (!limpio) return;
    historial.push(limpio); hi = historial.length;
    const [cmd, ...args] = limpio.split(/\s+/);
    const fn = comandos[cmd.toLowerCase()];
    if (!fn) return linea(`Comando no encontrado: ${cmd}. Prueba 'ayuda'.`, "err");
    const r = fn(...args);
    if (r == null) return;
    Array.isArray(r) ? linea(r[0], r[1]) : linea(r);
  }
  linea("Bienvenido a RussexTech OS · edición imperial ᛟ", "ok");
  linea("Escribe 'ayuda' para ver los comandos.");
  entrada.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { ejecutar(entrada.value); entrada.value = ""; }
    else if (e.key === "ArrowUp" && historial.length) { hi = Math.max(0, hi - 1); entrada.value = historial[hi]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { hi = Math.min(historial.length, hi + 1); entrada.value = historial[hi] || ""; }
    else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(comandos).filter((k) => k.startsWith(entrada.value.toLowerCase()));
      if (m.length === 1) entrada.value = m[0];
      else if (m.length > 1) linea(m.join("  "));
    }
  });
  cuerpoTerm.addEventListener("click", () => { if (!getSelection().toString()) entrada.focus({ preventScroll: true }); });

  /* ---------- Código Konami ---------- */
  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let ki = 0;
  addEventListener("keydown", (e) => {
    if (e.target === entrada) return;
    ki = e.key.toLowerCase() === konami[ki].toLowerCase() ? ki + 1 : (e.key === konami[0] ? 1 : 0);
    if (ki === konami.length) { ki = 0; confeti(); toast("🎮 ¡Código Konami desbloqueado!"); }
  });

  $("#anio").textContent = new Date().getFullYear();
})();
