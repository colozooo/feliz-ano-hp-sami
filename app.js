/* ==========================================================================
   CONFIGURACIÓN PERSONALIZABLE
   Edita aquí tu clave, fecha objetivo, audios, carta, álbum y cromo mágico.
   ========================================================================== */
const SECRET_PIN = "0911"; // <-- Clave secreta de 4 dígitos

// 1 de enero 2027 00:00:00 en Venezuela (UTC-4)
const TARGET_DATE = new Date("2027-01-01T00:00:00-04:00").getTime();

const CONFIG = {
  audio: {
    countdownSrc: "./archivos/pista%201.mp3",
    contentSrc: "./archivos/pista%202.mp3",
    countdownVolume: 0.85,
    contentVolume: 0.425, // Mitad del volumen de la primera pista
    crossfadeMs: 2600,
  },
  envelope: {
    to: "la mas Encantadora",
    from: "Tu siempre Tonto",
  },
  letter: {
    greeting: "Hola querida",
    paragraphs: [
      "Quisiera poder estar ahora llenándote de besos hasta morirme; es, sinceramente, lo que más deseo en este instante mientras lees esto. A falta de ese privilegio, decidí escribirte un poco aunque mi cabeza funcione bastante mal cuando pienso en ti (se atonta un poco).",
      "Queria decirte cuánto me encantas, me gustas, me fascinas, me enamoras y lo chula que estás, y lo mucho que disfruto compartir contigo aun estando lejos. Me resulta curioso —y a veces confuso— que, pese a rara vez extrañar a alguien, contigo sucede tantas veces; y al mismo tiempo, por confuso que sea, muchas veces pareces estar más cerca que quienes sí están físicamente. El caso es que no podría estar más agradecido de que me permitas compartir contigo el tiempo y hasta soñar contigo a veces (no preguntes qué cosas).",
      "También queria contarte que pese hacer la comunión y confirmación (válida aunque fue corta, ¿ok?), nunca he sido tan creyente, eso ya lo sabes, y pues rara vez habré agradecido de verdad algo a Dios; pero he de admitir que no pude evitar hacerlo después de nuestra primera cita. Recordando eso, me acordé de una de tus preguntitas... que me faltó responder la otra vez, y diría que si alguna vez tuviera que defenderme de un dementor, pondria en mi cabeza el momento de ambos en aquel elevador, muy cerca el uno del otro, no solo por la atracción de dicho momento si no por qué realmente me hizo feliz poder estar al fin compartiendo contigo.",
    ],
    closing: "Te quiero, amo y adoro, con cariño,",
    signature: "Alfonzo ✨",
  },
  albumCover: {
    crestSrc: "./archivos/album/portada-escudo.jpg",
    kicker: "Escuela de Magia y Hechicería",
    title: "HOGWARTS",
    subtitle: "✦ El Pensadero ✦",
    hint: "DESLIZA LA PAGINA",
  },
  albumPages: [
    {
      roman: "Portada",
      layout: "cover",
      items: [],
    },
    {
      roman: "I",
      note: "✦ Desde el primer instante todo comenzó a brillar distinto ✦",
      layout: "spread-1",
      items: [
        { slot: "video", type: "video", src: "./archivos/album/video_2026-12-28_16-34-55.mp4", badge: "Retrato Vivo ✦" },
        { slot: "camera", type: "image", src: "./archivos/album/photo_2026-12-28_16-34-53.jpg" },
        { slot: "polaroid", type: "image", src: "./archivos/album/photo_2026-12-28_16-34-47.jpg" },
        { slot: "film-1", type: "image", src: "./archivos/album/photo_2026-12-28_16-34-30.jpg" },
        { slot: "film-2", type: "image", src: "./archivos/album/photo_2026-12-28_16-34-39.jpg" },
        { slot: "film-3", type: "image", src: "./archivos/album/photo_2026-12-28_16-34-41.jpg" },
      ],
    },
    {
      roman: "II",
      note: "✦ Tus risas son mi hechizo favorito contra cualquier día gris ✦",
      layout: "spread-2",
      items: [
        { slot: "tv", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-02.jpg" },
        { slot: "pol-1", type: "image", src: "./archivos/album/photo_2026-12-28_16-34-49.jpg" },
        { slot: "pol-2", type: "image", src: "./archivos/album/photo_2026-12-28_16-34-51.jpg" },
        { slot: "gold", type: "image", src: "./archivos/album/photo_2026-12-28_16-34-57.jpg" },
        { slot: "land", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-04.jpg" },
      ],
    },
    {
      roman: "III",
      note: "✦ Instantes que querré repetir siempre ✦",
      layout: "spread-3",
      items: [
        { slot: "video", type: "video", src: "./archivos/album/video_2026-12-28_16-35-24.mp4", badge: "Retrato Vivo ✦" },
        { slot: "camera", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-06.jpg" },
        { slot: "polaroid", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-17.jpg" },
        { slot: "film-1", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-00.jpg" },
        { slot: "film-2", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-08.jpg" },
        { slot: "film-3", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-11.jpg" },
      ],
    },
    {
      roman: "IV",
      note: "✦ Esa sonrisa tuya que me encanta tanto ✦",
      layout: "spread-4",
      items: [
        { slot: "tv", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-09.jpg" },
        { slot: "camera", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-15.jpg" },
        { slot: "trio-1", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-18.jpg" },
        { slot: "trio-2", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-21.jpg" },
        { slot: "trio-3", type: "image", src: "./archivos/album/photo_2026-12-28_16-35-22.jpg" },
      ],
    },
  ],
  frogCard: {
    image: "./archivos/ranita.jpg",
    imageAlt: "Cromo de Rana de Chocolate",
    stamp: "ARCHIVO",
    scratchHint: "Rasga el sello dorado con tu dedo o mouse para descubrir el cromo.",
    revealedHint: "Toca o desliza el cromo para voltearlo.",
    scratchLabel: "RASGA PARA REVELAR",
    backTitle: "Ficha de Colección",
    fields: [
      { label: "Serie", value: "Archivo Clasificado" },
      { label: "Rareza", value: "Ultra rara" },
      { label: "Estado", value: "Conservada por motivos históricos" },
    ],
    quote: "Ni los dueños la presumen, pero nadie la tira. No apto para exhibición.",
  },
};

/* ==========================================================================
   ESTADO GLOBAL
   ========================================================================== */
let currentPin = "";
let countdownInterval = null;
let midnightReached = false;
let isTransitioningToPin = false;
let isMapAnimating = false;
let introCompleted = false;
let initialViewMode = "countdown"; // "countdown" | "ready" | "pin" | "oath" | "content"

/* ==========================================================================
   1. SISTEMA DE AUDIO (PISTA 1 -> CROSSFADE -> PISTA 2) + TOCADISCOS INTRO/ESQUINA
   ========================================================================== */
const AudioManager = (() => {
  let track1 = null;
  let track2 = null;
  let turntableBtn = null;

  let audioCtx = null;
  let gain1 = null;
  let gain2 = null;
  let useWebAudio = false;

  let activeKey = "countdown"; // "countdown" | "content"
  let userMuted = false;
  let isPlaying = false;
  let fadeRafId = null;
  let onIntroActivated = null;

  function setupWebAudio() {
    if (useWebAudio || window.location.protocol === "file:") return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      audioCtx = new AudioCtx();
      const src1 = audioCtx.createMediaElementSource(track1);
      const src2 = audioCtx.createMediaElementSource(track2);
      gain1 = audioCtx.createGain();
      gain2 = audioCtx.createGain();

      gain1.gain.value = 0;
      gain2.gain.value = 0;

      src1.connect(gain1).connect(audioCtx.destination);
      src2.connect(gain2).connect(audioCtx.destination);

      track1.volume = 1;
      track2.volume = 1;
      useWebAudio = true;
    } catch (_err) {
      useWebAudio = false;
    }
  }

  function setTrackLevel(which, level) {
    const clamped = Math.max(0, Math.min(1, level));
    if (useWebAudio && audioCtx) {
      const targetGain = which === 1 ? gain1 : gain2;
      if (targetGain) {
        targetGain.gain.setValueAtTime(clamped, audioCtx.currentTime);
      }
    } else {
      const el = which === 1 ? track1 : track2;
      if (el) el.volume = clamped;
    }
  }

  function getTrackLevel(which) {
    if (useWebAudio) {
      const g = which === 1 ? gain1 : gain2;
      return g ? g.gain.value : 0;
    }
    const el = which === 1 ? track1 : track2;
    return el ? el.volume : 0;
  }

  function updateTurntableUI() {
    if (!turntableBtn) return;
    turntableBtn.classList.toggle("is-playing", isPlaying && !userMuted);
    turntableBtn.classList.toggle("is-muted", userMuted);
    turntableBtn.setAttribute("aria-pressed", String(userMuted));
    turntableBtn.setAttribute(
      "aria-label",
      !introCompleted
        ? "Encender tocadiscos y comenzar"
        : userMuted
        ? "Activar música"
        : "Silenciar música"
    );
  }

  function cancelFade() {
    if (fadeRafId) {
      cancelAnimationFrame(fadeRafId);
      fadeRafId = null;
    }
  }

  function animateLevels(from1, to1, from2, to2, durationMs, onDone) {
    cancelFade();
    const start = performance.now();

    function step(now) {
      const raw = durationMs > 0 ? Math.min(1, (now - start) / durationMs) : 1;
      const ease = 0.5 - Math.cos(raw * Math.PI) * 0.5;
      setTrackLevel(1, from1 + (to1 - from1) * ease);
      setTrackLevel(2, from2 + (to2 - from2) * ease);

      if (raw < 1) {
        fadeRafId = requestAnimationFrame(step);
      } else {
        fadeRafId = null;
        if (onDone) onDone();
      }
    }

    fadeRafId = requestAnimationFrame(step);
  }

  function activeAudioElement() {
    return activeKey === "countdown" ? track1 : track2;
  }

  async function ensureAudioCtxResumed() {
    if (useWebAudio && audioCtx && audioCtx.state === "suspended") {
      try {
        await audioCtx.resume();
      } catch (_err) {
        // Ignorar
      }
    }
  }

  async function startActiveTrack(fadeInMs = 850) {
    if (userMuted) return false;
    setupWebAudio();
    await ensureAudioCtxResumed();

    const activeEl = activeAudioElement();
    const activeNum = activeKey === "countdown" ? 1 : 2;
    const otherNum = activeNum === 1 ? 2 : 1;
    const otherEl = otherNum === 1 ? track1 : track2;

    if (otherEl && !otherEl.paused) {
      otherEl.pause();
    }
    setTrackLevel(otherNum, 0);

    try {
      if (activeEl.paused) {
        setTrackLevel(activeNum, 0);
        await activeEl.play();
      }
      isPlaying = true;
      const from1 = getTrackLevel(1);
      const from2 = getTrackLevel(2);
      const to1 = activeNum === 1 ? CONFIG.audio.countdownVolume : 0;
      const to2 = activeNum === 2 ? CONFIG.audio.contentVolume : 0;
      animateLevels(from1, to1, from2, to2, fadeInMs);
      updateTurntableUI();
      return true;
    } catch (_err) {
      isPlaying = false;
      updateTurntableUI();
      return false;
    }
  }

  async function handleTurntableClick() {
    // Primer toque: enciende el tocadiscos desde el centro y lo desliza a la esquina
    if (!introCompleted) {
      introCompleted = true;
      userMuted = false;

      // Chispas doradas alrededor del tocadiscos en el centro
      burstMagic(window.innerWidth / 2, window.innerHeight / 2, 34);

      // Lanza la música dentro del gesto del usuario sin bloquear la animación visual
      turntableBtn.classList.add("is-playing");
      turntableBtn.classList.remove("is-intro-center");
      turntableBtn.setAttribute("aria-label", "Silenciar música");
      startActiveTrack(950);

      if (onIntroActivated) {
        onIntroActivated();
      }
      return;
    }

    // Después del intro: alternar silencio sin mostrar mensajes de toast
    if (!userMuted && isPlaying) {
      userMuted = true;
      isPlaying = false;
      updateTurntableUI();

      const from1 = getTrackLevel(1);
      const from2 = getTrackLevel(2);
      animateLevels(from1, 0, from2, 0, 420, () => {
        if (userMuted) {
          track1.pause();
          track2.pause();
        }
      });
    } else {
      userMuted = false;
      await startActiveTrack(600);
    }
  }

  async function crossfadeToContent() {
    if (activeKey === "content") return;
    activeKey = "content";

    if (userMuted) {
      track1.pause();
      track1.currentTime = 0;
      setTrackLevel(1, 0);
      setTrackLevel(2, 0);
      updateTurntableUI();
      return;
    }

    setupWebAudio();
    await ensureAudioCtxResumed();

    try {
      track2.currentTime = 0;
      setTrackLevel(2, 0);
      await track2.play();
      isPlaying = true;
      updateTurntableUI();

      const startLevel1 = !track1.paused ? getTrackLevel(1) : 0;
      const duration = startLevel1 > 0.01 ? CONFIG.audio.crossfadeMs : 1100;

      cancelFade();
      const t0 = performance.now();
      const targetVol = CONFIG.audio.contentVolume;

      function step(now) {
        const t = Math.min(1, (now - t0) / duration);
        const fadeOut = Math.cos(t * Math.PI * 0.5) * startLevel1;
        const fadeIn = Math.sin(t * Math.PI * 0.5) * targetVol;

        setTrackLevel(1, fadeOut);
        setTrackLevel(2, fadeIn);

        if (t < 1) {
          fadeRafId = requestAnimationFrame(step);
        } else {
          fadeRafId = null;
          setTrackLevel(1, 0);
          setTrackLevel(2, targetVol);
          track1.pause();
          track1.currentTime = 0;
        }
      }

      fadeRafId = requestAnimationFrame(step);
    } catch (_err) {
      isPlaying = false;
      updateTurntableUI();
    }
  }

  function setInitialTrack(key) {
    activeKey = key === "content" ? "content" : "countdown";
  }

  function init(introCallback) {
    track1 = document.getElementById("audio-track-1");
    track2 = document.getElementById("audio-track-2");
    turntableBtn = document.getElementById("mini-turntable");
    onIntroActivated = introCallback;

    track1.src = CONFIG.audio.countdownSrc;
    track2.src = CONFIG.audio.contentSrc;

    turntableBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      handleTurntableClick();
    });

    updateTurntableUI();
  }

  return {
    init,
    setInitialTrack,
    crossfadeToContent,
  };
})();

/* ==========================================================================
   2. CUENTA REGRESIVA (HORA DE VENEZUELA UTC-4)
   ========================================================================== */
function setBodyCountdownState(isCountdown) {
  document.body.classList.toggle("is-countdown", isCountdown);
}

function enterMidnightReadyState() {
  if (midnightReached) return;
  midnightReached = true;

  document.getElementById("timer").classList.add("hidden");
  document.getElementById("countdown-ready-msg").classList.remove("hidden");
  document.getElementById("btn-start").classList.remove("hidden");

  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }

  PatronusEngine.setMidnightAwaitingStart();
}

function updateCountdown() {
  const now = Date.now();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    enterMidnightReadyState();
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(d).padStart(2, "0");
  document.getElementById("hours").textContent = String(h).padStart(2, "0");
  document.getElementById("minutes").textContent = String(m).padStart(2, "0");
  document.getElementById("seconds").textContent = String(s).padStart(2, "0");
}

/* ==========================================================================
   3. NAVEGACIÓN, TECLADO NUMÉRICO Y MAPA DEL MERODEADOR (JURAMENTO / TRAVESURA)
   ========================================================================== */
function revealPinScreen() {
  const countdownEl = document.getElementById("step-countdown");
  const pinEl = document.getElementById("step-pin");

  countdownEl.classList.add("hidden");
  countdownEl.classList.remove("step-fade-out");
  setBodyCountdownState(false);

  pinEl.classList.remove("hidden");
  pinEl.classList.remove("step-fade-in");
  void pinEl.offsetWidth;
  pinEl.classList.add("step-fade-in");

  // Precarga pista 2 al llegar al PIN para que el crossfade sea inmediato
  const track2 = document.getElementById("audio-track-2");
  if (track2 && track2.preload === "none") {
    track2.preload = "auto";
    track2.load();
  }
}

function goToPin(immediate = false) {
  if (immediate) {
    PatronusEngine.setIdle();
    revealPinScreen();
    return;
  }

  if (isTransitioningToPin) return;
  isTransitioningToPin = true;

  const countdownEl = document.getElementById("step-countdown");
  countdownEl.classList.add("step-fade-out");

  // Los Patronus se unen en el centro, se evaporan en partículas y dan paso a la clave
  PatronusEngine.playStartConvergence(() => {
    revealPinScreen();
    isTransitioningToPin = false;
  });
}

function renderPin() {
  const filled = "•".repeat(currentPin.length);
  const empty = "_".repeat(SECRET_PIN.length - currentPin.length);
  document.getElementById("pin-display").textContent = filled + empty;
}

function pressKey(num) {
  if (currentPin.length < SECRET_PIN.length) {
    currentPin += num;
    document.getElementById("pin-error").textContent = "";
    renderPin();
    if (currentPin.length === SECRET_PIN.length) {
      setTimeout(checkPin, 140);
    }
  }
}

function clearPin() {
  currentPin = "";
  document.getElementById("pin-error").textContent = "";
  renderPin();
}

function checkPin() {
  const pinSection = document.getElementById("step-pin");
  const errorEl = document.getElementById("pin-error");

  if (currentPin === SECRET_PIN) {
    pinSection.classList.add("hidden");
    AudioManager.crossfadeToContent();
    showOathScreen();
    burstMagic(window.innerWidth / 2, window.innerHeight * 0.45, 42);
  } else {
    errorEl.textContent = "Hechizo incorrecto, intenta otra vez";
    pinSection.classList.remove("shake");
    void pinSection.offsetWidth;
    pinSection.classList.add("shake");
    currentPin = "";
    renderPin();
  }
}

/* Muestra únicamente el botón "Juro solemnemente que mis intenciones no son buenas" */
function showOathScreen() {
  setBodyCountdownState(false);
  document.getElementById("step-countdown").classList.add("hidden");
  document.getElementById("step-pin").classList.add("hidden");
  document.getElementById("step-content").classList.add("hidden");
  document.getElementById("step-farewell").classList.add("hidden");

  const oathSection = document.getElementById("step-oath");
  const oathBtn = document.getElementById("btn-oath");
  oathBtn.classList.remove("is-unfolding");
  oathSection.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Una vez puesta la clave, los Patronus pasean a cada lado y se visitan de vez en cuando
  PatronusEngine.startContentSidesRoaming();
}

/* Abre el mapa/pergamino con animación fluida */
function openMarauderMap() {
  if (isMapAnimating) return;
  isMapAnimating = true;

  const oathSection = document.getElementById("step-oath");
  const oathBtn = document.getElementById("btn-oath");
  const contentEl = document.getElementById("step-content");

  const rect = oathBtn.getBoundingClientRect();
  burstMagic(rect.left + rect.width / 2, rect.top + rect.height / 2, 46);
  oathBtn.classList.add("is-unfolding");

  setTimeout(() => {
    oathSection.classList.add("hidden");
    oathBtn.classList.remove("is-unfolding");

    contentEl.classList.remove("hidden", "is-map-closing", "is-map-opening");
    void contentEl.offsetWidth;
    contentEl.classList.add("is-map-opening");
    window.scrollTo({ top: 0, behavior: "instant" });
    ensureScrapbookVideosPlaying();

    setTimeout(() => {
      contentEl.classList.remove("is-map-opening");
      isMapAnimating = false;
    }, 1060);
  }, 320);
}

/* Cierra el pergamino al tocar "Travesura realizada ✨" y deja el mensaje final sin reapertura */
function closeMarauderMap() {
  if (isMapAnimating) return;
  isMapAnimating = true;

  const contentEl = document.getElementById("step-content");
  const mischiefBtn = document.getElementById("btn-mischief-managed");
  const rect = mischiefBtn.getBoundingClientRect();
  burstMagic(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);

  contentEl.classList.remove("is-map-opening");
  contentEl.classList.add("is-map-closing");

  setTimeout(() => {
    contentEl.classList.add("hidden");
    contentEl.classList.remove("is-map-closing");
    document.getElementById("step-oath").classList.add("hidden");

    const farewellEl = document.getElementById("step-farewell");
    farewellEl.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    isMapAnimating = false;
  }, 820);
}

/* Abre contenido directamente (usado en ?preview=content) */
function showContentExperienceDirect() {
  setBodyCountdownState(false);
  document.getElementById("step-countdown").classList.add("hidden");
  document.getElementById("step-pin").classList.add("hidden");
  document.getElementById("step-oath").classList.add("hidden");
  document.getElementById("step-farewell").classList.add("hidden");

  const contentEl = document.getElementById("step-content");
  contentEl.classList.remove("hidden", "is-map-closing");
  contentEl.classList.add("is-map-opening");
  setTimeout(() => contentEl.classList.remove("is-map-opening"), 1060);

  ensureScrapbookVideosPlaying();
  PatronusEngine.startContentSidesRoaming();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initMarauderControls() {
  const oathBtn = document.getElementById("btn-oath");
  const mischiefBtn = document.getElementById("btn-mischief-managed");
  if (oathBtn) oathBtn.addEventListener("click", openMarauderMap);
  if (mischiefBtn) mischiefBtn.addEventListener("click", closeMarauderMap);
}

/* Soporte para teclado físico en el paso del PIN */
document.addEventListener("keydown", (event) => {
  if (!introCompleted) return;

  const pinVisible = !document.getElementById("step-pin").classList.contains("hidden");
  if (pinVisible) {
    if (/^[0-9]$/.test(event.key)) {
      pressKey(event.key);
    } else if (event.key === "Backspace" || event.key === "Escape") {
      clearPin();
    } else if (event.key === "Enter") {
      checkPin();
    }
  }
});

/* ==========================================================================
   4. SOBRE CON SELLO DE LACRE Y CARTA EN PERGAMINO (REVELADO LENTO + AUTO-SCROLL)
   ========================================================================== */
function initEnvelopeAndLetter() {
  document.getElementById("envelope-to").textContent = CONFIG.envelope.to;
  document.getElementById("envelope-from").textContent = CONFIG.envelope.from;

  const greetingEl = document.getElementById("letter-greeting");
  const bodyEl = document.getElementById("letter-body");
  const footerEl = document.querySelector(".parchment-footer");
  const closingEl = document.getElementById("letter-closing");
  const signatureEl = document.getElementById("letter-signature");

  const envelopeStage = document.querySelector(".envelope-stage");
  const envelope = document.getElementById("magic-envelope");
  const seal = document.getElementById("wax-seal");
  const parchmentWrap = document.getElementById("letter-parchment");
  const parchmentSheet = document.getElementById("parchment-sheet");
  const hint = document.getElementById("envelope-hint");
  const refoldBtn = document.getElementById("btn-refold");
  const revealAllBtn = document.getElementById("btn-reveal-all");

  let inkQueue = [];
  let inkIndex = 0;
  let inkTimer = null;

  function populateInkSpans(container, text, charDelay, extraEndPause = 0) {
    container.innerHTML = "";
    const chars = Array.from(text);
    chars.forEach((ch, idx) => {
      const span = document.createElement("span");
      span.className = "ink-char";
      span.textContent = ch;
      container.appendChild(span);

      let delay = charDelay;
      if (ch === "," || ch === ";") delay += 65;
      else if (ch === "." || ch === "!" || ch === "?" || ch === "…") delay += 130;
      else if (ch === " ") delay = Math.max(8, charDelay * 0.55);

      if (idx === chars.length - 1) delay += extraEndPause;

      inkQueue.push({ span, delay, container });
    });
  }

  function buildLetterInk() {
    stopInkReveal();
    inkQueue = [];
    inkIndex = 0;

    populateInkSpans(greetingEl, CONFIG.letter.greeting, 26, 200);

    bodyEl.innerHTML = "";
    CONFIG.letter.paragraphs.forEach((text, pIdx) => {
      const p = document.createElement("p");
      bodyEl.appendChild(p);
      const endPause = pIdx === CONFIG.letter.paragraphs.length - 1 ? 240 : 190;
      populateInkSpans(p, text, 15, endPause);
    });

    footerEl.classList.add("is-pending");
    populateInkSpans(closingEl, CONFIG.letter.closing, 20, 150);
    populateInkSpans(signatureEl, CONFIG.letter.signature, 28, 0);
  }

  function stopInkReveal() {
    if (inkTimer) {
      clearTimeout(inkTimer);
      inkTimer = null;
    }
  }

  function revealAllImmediately() {
    stopInkReveal();
    footerEl.classList.remove("is-pending");
    inkQueue.forEach((item) => item.span.classList.add("is-inked"));
    inkIndex = inkQueue.length;
    revealAllBtn.classList.add("hidden");
  }

  function stepInkReveal() {
    if (inkIndex >= inkQueue.length) {
      revealAllBtn.classList.add("hidden");
      return;
    }

    const item = inkQueue[inkIndex];
    if (item.container === closingEl || item.container === signatureEl) {
      footerEl.classList.remove("is-pending");
    }

    item.span.classList.add("is-inked");
    inkIndex++;

    if (inkIndex < inkQueue.length) {
      inkTimer = setTimeout(stepInkReveal, item.delay);
    } else {
      revealAllBtn.classList.add("hidden");
    }
  }

  function startInkReveal() {
    stopInkReveal();
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      revealAllImmediately();
      return;
    }

    revealAllBtn.classList.remove("hidden");
    inkTimer = setTimeout(stepInkReveal, 360);
  }

  function scrollToLetterTop() {
    if (!parchmentSheet) return;
    const rect = parchmentSheet.getBoundingClientRect();
    const offset = window.innerWidth <= 480 ? 78 : 88;
    const targetY = Math.max(0, window.scrollY + rect.top - offset);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  buildLetterInk();

  function openEnvelope(event) {
    if (envelope.classList.contains("is-open")) return;
    if (envelopeStage) envelopeStage.classList.add("is-open");
    envelope.classList.add("is-open");
    envelope.setAttribute("aria-expanded", "true");
    hint.textContent = "✦ Sello roto • La tinta mágica revela tu carta… ✦";

    const rect = seal.getBoundingClientRect();
    burstMagic(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);

    buildLetterInk();

    setTimeout(() => {
      parchmentWrap.classList.add("is-visible");
      parchmentWrap.setAttribute("aria-hidden", "false");
      startInkReveal();

      // Desliza suavemente hacia el principio de la carta al desplegarse
      setTimeout(scrollToLetterTop, 180);
      setTimeout(scrollToLetterTop, 620);
    }, 320);

    if (event) event.stopPropagation();
  }

  function closeEnvelope() {
    stopInkReveal();
    revealAllBtn.classList.add("hidden");
    parchmentWrap.classList.remove("is-visible");
    parchmentWrap.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      if (envelopeStage) envelopeStage.classList.remove("is-open");
      envelope.classList.remove("is-open");
      envelope.setAttribute("aria-expanded", "false");
      hint.textContent = "✨ Toca el sello de lacre para abrir ✨";
      buildLetterInk();
    }, 260);
  }

  seal.addEventListener("click", openEnvelope);
  envelope.addEventListener("click", openEnvelope);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope(e);
    }
  });
  revealAllBtn.addEventListener("click", revealAllImmediately);
  refoldBtn.addEventListener("click", closeEnvelope);
}

/* ==========================================================================
   5. ÁLBUM INTERACTIVO CUADERNO DE RECORTES + RETRATOS EN MOVIMIENTO (EL PENSADERO)
   ========================================================================== */
let currentAlbumPage = 0;
let isFlippingPage = false;

function ensureScrapbookVideosPlaying() {
  document.querySelectorAll("#scrapbook-stage video").forEach((vid) => {
    vid.muted = true;
    vid.defaultMuted = true;
    vid.controls = false;
    vid.play().catch(() => {});
  });
}

function initMemoryGallery() {
  const prevBtn = document.getElementById("btn-album-prev");
  const nextBtn = document.getElementById("btn-album-next");
  const scrapbookEl = document.getElementById("scrapbook");

  function goPrevPage() {
    if (isFlippingPage) return;
    const prevIdx = (currentAlbumPage - 1 + CONFIG.albumPages.length) % CONFIG.albumPages.length;
    renderScrapbookPage(prevIdx, "prev");
  }

  function goNextPage() {
    if (isFlippingPage) return;
    const nextIdx = (currentAlbumPage + 1) % CONFIG.albumPages.length;
    renderScrapbookPage(nextIdx, "next");
  }

  prevBtn.addEventListener("click", goPrevPage);
  nextBtn.addEventListener("click", goNextPage);

  // Soporte táctil (swipe horizontal sin bloquear scroll vertical)
  let touchStartX = 0;
  let touchStartY = 0;
  scrapbookEl.addEventListener(
    "touchstart",
    (e) => {
      if (!e.touches || !e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  scrapbookEl.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        if (dx < 0) goNextPage();
        else goPrevPage();
      }
    },
    { passive: true }
  );

  renderScrapbookPage(0, "none");
}

function buildMagicVideoMarkup(item, tiltClass = "") {
  return `
    <div class="scrap-item ${tiltClass}">
      <div class="scrap-magic-video">
        <video src="${item.src}" autoplay loop muted playsinline disablepictureinpicture preload="metadata"></video>
        <div class="scrap-magic-plaque"><span>✦</span><span>${item.badge || "Retrato Vivo"}</span><span>✦</span></div>
      </div>
    </div>
  `;
}

function buildCameraMarkup(item, tiltClass = "") {
  return `
    <div class="scrap-item ${tiltClass}">
      <div class="scrap-camera">
        <div class="scrap-camera__bar">
          <span>PENSADERO • 35MM</span>
          <span class="scrap-camera__dot" aria-hidden="true"></span>
        </div>
        <div class="scrap-camera__view">
          <img src="${item.src}" alt="Recuerdo del álbum" loading="lazy" />
        </div>
      </div>
    </div>
  `;
}

function buildTvMarkup(item, tiltClass = "") {
  return `
    <div class="scrap-item ${tiltClass}">
      <div class="scrap-tv">
        <div class="scrap-tv__screen">
          <img src="${item.src}" alt="Recuerdo del álbum" loading="lazy" />
        </div>
        <div class="scrap-tv__dials" aria-hidden="true">
          <span></span><span></span>
        </div>
      </div>
    </div>
  `;
}

function buildPolaroidMarkup(item, opts = {}) {
  const decoCls = opts.clip ? "has-clip" : opts.tape ? "has-tape" : "";
  const tiltCls = opts.tilt || "";
  return `
    <div class="scrap-item ${tiltCls}">
      <div class="scrap-polaroid ${decoCls}">
        <img src="${item.src}" alt="Recuerdo del álbum" loading="lazy" />
      </div>
    </div>
  `;
}

function buildGoldCornersMarkup(item, opts = {}) {
  const tiltCls = opts.tilt || "";
  return `
    <div class="scrap-item ${tiltCls}">
      <div class="scrap-gold-corners">
        <img src="${item.src}" alt="Recuerdo del álbum" loading="lazy" />
      </div>
    </div>
  `;
}

function buildFilmstripMarkup(items, tiltClass = "") {
  const frames = items
    .map(
      (item) => `
      <div class="filmstrip-frame">
        <img src="${item.src}" alt="Recuerdo del álbum" loading="lazy" />
      </div>
    `
    )
    .join("");
  return `<div class="scrap-filmstrip ${tiltClass}"><div class="filmstrip-frames">${frames}</div></div>`;
}

function buildScrapbookCollageHTML(page) {
  const bySlot = {};
  page.items.forEach((it) => {
    bySlot[it.slot] = it;
  });

  if (page.layout === "spread-1" || page.layout === "spread-3") {
    const isRightVideo = page.layout === "spread-3";
    const videoCol = buildMagicVideoMarkup(bySlot.video, isRightVideo ? "scrap-tilt-sr" : "scrap-tilt-sl");
    const sideCol = `
      <div class="collage-col">
        ${buildCameraMarkup(bySlot.camera, isRightVideo ? "scrap-tilt-sl" : "scrap-tilt-sr")}
        ${buildPolaroidMarkup(bySlot.polaroid, { tape: true, tilt: isRightVideo ? "scrap-tilt-r" : "scrap-tilt-l" })}
      </div>
    `;
    const filmItems = [bySlot["film-1"], bySlot["film-2"], bySlot["film-3"]].filter(Boolean);
    return `
      <div class="collage-grid collage-grid--video">
        <div class="collage-row collage-row--feature">
          ${isRightVideo ? sideCol + videoCol : videoCol + sideCol}
        </div>
        ${buildFilmstripMarkup(filmItems, isRightVideo ? "scrap-tilt-sl" : "scrap-tilt-sr")}
      </div>
      <p class="scrap-note">${page.note}</p>
    `;
  }

  if (page.layout === "spread-2") {
    return `
      <div class="collage-grid collage-grid--classic-alt">
        ${buildTvMarkup(bySlot.tv, "scrap-tilt-sl")}
        <div class="collage-row collage-row--trio">
          ${buildPolaroidMarkup(bySlot["pol-1"], { tape: true, tilt: "scrap-tilt-l" })}
          ${buildPolaroidMarkup(bySlot["pol-2"], { clip: true, tilt: "scrap-tilt-sr" })}
          ${buildGoldCornersMarkup(bySlot.gold, { tilt: "scrap-tilt-r" })}
        </div>
        ${buildCameraMarkup(bySlot.land, "scrap-tilt-sr")}
      </div>
      <p class="scrap-note">${page.note}</p>
    `;
  }

  // spread-4
  return `
    <div class="collage-grid collage-grid--classic">
      ${buildTvMarkup(bySlot.tv, "scrap-tilt-sr")}
      ${buildCameraMarkup(bySlot.camera, "scrap-tilt-sl")}
      <div class="collage-row collage-row--trio">
        ${buildPolaroidMarkup(bySlot["trio-1"], { tape: true, tilt: "scrap-tilt-l" })}
        ${buildPolaroidMarkup(bySlot["trio-2"], { clip: true, tilt: "scrap-tilt-sr" })}
        ${buildPolaroidMarkup(bySlot["trio-3"], { tape: true, tilt: "scrap-tilt-r" })}
      </div>
    </div>
    <p class="scrap-note">${page.note}</p>
  `;
}

function createSheetElement(page) {
  const sheet = document.createElement("div");

  if (page.layout === "cover") {
    sheet.className = "scrapbook-sheet scrapbook-sheet--cover";
    sheet.setAttribute("role", "button");
    sheet.setAttribute("tabindex", "0");
    sheet.setAttribute("aria-label", "Abrir portada del álbum");
    sheet.innerHTML = `
      <span class="cover-stitching" aria-hidden="true"></span>
      <span class="cover-corner cover-corner--tr" aria-hidden="true"></span>
      <span class="cover-corner cover-corner--br" aria-hidden="true"></span>
      <span class="cover-stud cover-stud--1" aria-hidden="true"></span>
      <span class="cover-stud cover-stud--2" aria-hidden="true"></span>
      <span class="cover-stud cover-stud--3" aria-hidden="true"></span>
      <span class="cover-stud cover-stud--4" aria-hidden="true"></span>
      <span class="cover-stud cover-stud--5" aria-hidden="true"></span>
      <span class="cover-stud cover-stud--6" aria-hidden="true"></span>
      <span class="cover-clasp cover-clasp--top" aria-hidden="true"></span>
      <span class="cover-clasp cover-clasp--bottom" aria-hidden="true"></span>

      <div class="cover-header">
        <p class="cover-kicker">${CONFIG.albumCover.kicker}</p>
        <h4 class="cover-title">${CONFIG.albumCover.title}</h4>
      </div>

      <div class="cover-crest-frame">
        <img src="${CONFIG.albumCover.crestSrc}" alt="Escudo de Hogwarts" />
      </div>

      <div class="cover-footer">
        <p class="cover-subtitle">${CONFIG.albumCover.subtitle}</p>
        <p class="cover-hint">${CONFIG.albumCover.hint}</p>
      </div>
    `;
    const openFromCover = () => {
      if (!isFlippingPage) renderScrapbookPage(1, "next");
    };
    sheet.addEventListener("click", openFromCover);
    sheet.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFromCover();
      }
    });
    return sheet;
  }

  sheet.className = "scrapbook-sheet";
  sheet.innerHTML = `
    <div class="sheet-head">
      <span class="sheet-num">Hoja ${page.roman} de IV</span>
    </div>
    ${buildScrapbookCollageHTML(page)}
  `;

  return sheet;
}

function renderScrapbookPage(pageIndex, direction = "none") {
  const stage = document.getElementById("scrapbook-stage");
  const page = CONFIG.albumPages[pageIndex];
  const outgoing = stage.querySelector(".scrapbook-sheet");
  const incoming = createSheetElement(page);

  currentAlbumPage = pageIndex;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!outgoing || direction === "none" || prefersReduced) {
    stage.innerHTML = "";
    stage.appendChild(incoming);
    ensureScrapbookVideosPlaying();
    return;
  }

  isFlippingPage = true;

  if (direction === "next") {
    incoming.classList.add("is-under-next");
    outgoing.classList.add("is-flip-out-next");
    stage.insertBefore(incoming, outgoing);
  } else {
    outgoing.classList.add("is-under-prev");
    incoming.classList.add("is-flip-in-prev");
    stage.appendChild(incoming);
  }

  ensureScrapbookVideosPlaying();

  setTimeout(() => {
    if (outgoing.parentNode === stage) {
      stage.removeChild(outgoing);
    }
    incoming.classList.remove("is-under-next", "is-flip-in-prev");
    isFlippingPage = false;
  }, 630);
}

/* ==========================================================================
   6. CROMO PENTAGONAL DE RANA DE CHOCOLATE (RASCABLE + PARALAJE + GIRO 3D)
   ========================================================================== */
function initFrogCard() {
  const card = document.getElementById("frog-card");
  const tiltLayer = document.getElementById("frog-tilt-layer");
  const scratchCanvas = document.getElementById("frog-scratch-canvas");
  const sectionDesc = document.getElementById("frog-section-desc");
  if (!card || !CONFIG.frogCard) return;

  const data = CONFIG.frogCard;
  const photoEl = document.getElementById("frog-photo");
  const stampEl = document.getElementById("frog-stamp");
  const backTitleEl = document.getElementById("frog-back-title");
  const specsEl = document.getElementById("frog-specs");
  const quoteEl = document.getElementById("frog-quote");

  if (photoEl) {
    photoEl.src = data.image;
    photoEl.alt = data.imageAlt || "Cromo de Rana de Chocolate";
  }
  if (stampEl) stampEl.textContent = data.stamp;
  if (backTitleEl) backTitleEl.textContent = data.backTitle;
  if (quoteEl) quoteEl.textContent = data.quote;
  if (sectionDesc) sectionDesc.textContent = data.scratchHint;

  if (specsEl && Array.isArray(data.fields)) {
    specsEl.innerHTML = data.fields
      .map(
        (field) => `
        <div class="frog-spec-row">
          <dt>${field.label}</dt>
          <dd>${field.value}</dd>
        </div>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     A. CAPA RASCABLE / RASGAR PARA REVELAR
     ------------------------------------------------------------------------ */
  const SCRATCH_W = 360;
  const SCRATCH_H = 390;
  let isRevealed = false;
  let isScratching = false;
  let lastPt = null;
  let strokeCount = 0;
  let revealedTimestamp = 0;

  const sctx = scratchCanvas ? scratchCanvas.getContext("2d", { willReadFrequently: true }) : null;

  function drawScratchFoil() {
    if (!scratchCanvas || !sctx) return;
    scratchCanvas.width = SCRATCH_W;
    scratchCanvas.height = SCRATCH_H;

    sctx.globalCompositeOperation = "source-over";
    sctx.clearRect(0, 0, SCRATCH_W, SCRATCH_H);

    // Base metálica dorada-bronce encantada
    const bgGrad = sctx.createLinearGradient(0, 0, SCRATCH_W, SCRATCH_H);
    bgGrad.addColorStop(0, "#d7b04c");
    bgGrad.addColorStop(0.28, "#8c621c");
    bgGrad.addColorStop(0.54, "#f1d77b");
    bgGrad.addColorStop(0.78, "#9c7021");
    bgGrad.addColorStop(1, "#5c3d0e");
    sctx.fillStyle = bgGrad;
    sctx.fillRect(0, 0, SCRATCH_W, SCRATCH_H);

    // Textura sutil de lámina metálica cepillada
    sctx.strokeStyle = "rgba(255, 246, 200, 0.14)";
    sctx.lineWidth = 1.5;
    for (let i = -SCRATCH_H; i < SCRATCH_W + SCRATCH_H; i += 10) {
      sctx.beginPath();
      sctx.moveTo(i, 0);
      sctx.lineTo(i - SCRATCH_H * 0.55, SCRATCH_H);
      sctx.stroke();
    }

    // Borde pentagonal interior grabado en la lámina
    sctx.strokeStyle = "rgba(46, 27, 6, 0.45)";
    sctx.lineWidth = 3;
    sctx.beginPath();
    sctx.moveTo(180, 14);
    sctx.lineTo(345, 143);
    sctx.lineTo(284, 376);
    sctx.lineTo(76, 376);
    sctx.lineTo(15, 143);
    sctx.closePath();
    sctx.stroke();

    // Estrellitas grabadas
    const stars = [
      [180, 62],
      [114, 128],
      [246, 128],
      [104, 276],
      [256, 276],
      [180, 326],
    ];
    sctx.fillStyle = "rgba(52, 31, 7, 0.48)";
    stars.forEach(([sx, sy]) => {
      sctx.beginPath();
      sctx.moveTo(sx, sy - 7);
      sctx.lineTo(sx + 2, sy - 2);
      sctx.lineTo(sx + 7, sy);
      sctx.lineTo(sx + 2, sy + 2);
      sctx.lineTo(sx, sy + 7);
      sctx.lineTo(sx - 2, sy + 2);
      sctx.lineTo(sx - 7, sy);
      sctx.lineTo(sx - 2, sy - 2);
      sctx.closePath();
      sctx.fill();
    });

    // Sello central grabado invitando a rasgar
    sctx.fillStyle = "rgba(38, 22, 5, 0.78)";
    sctx.font = "700 16px Cinzel, Georgia, serif";
    sctx.textAlign = "center";
    sctx.textBaseline = "middle";
    sctx.fillText("✦", 180, 174);
    sctx.fillText(data.scratchLabel || "RASGA PARA REVELAR", 180, 204);
    sctx.font = "italic 14px 'Crimson Text', Georgia, serif";
    sctx.fillStyle = "rgba(38, 22, 5, 0.68)";
    sctx.fillText("Desliza el dedo o mouse", 180, 232);
  }

  function getCanvasCoords(clientX, clientY) {
    const rect = card.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * SCRATCH_W,
      y: ((clientY - rect.top) / rect.height) * SCRATCH_H,
    };
  }

  function scratchAt(clientX, clientY) {
    if (!sctx || isRevealed) return;
    const pt = getCanvasCoords(clientX, clientY);

    sctx.globalCompositeOperation = "destination-out";
    sctx.lineCap = "round";
    sctx.lineJoin = "round";
    sctx.lineWidth = 54;

    sctx.beginPath();
    if (lastPt) {
      sctx.moveTo(lastPt.x, lastPt.y);
      sctx.lineTo(pt.x, pt.y);
    } else {
      sctx.moveTo(pt.x - 0.5, pt.y);
      sctx.lineTo(pt.x + 0.5, pt.y);
    }
    sctx.stroke();

    // Borde ligeramente rasgado para sensación orgánica
    for (let i = 0; i < 3; i++) {
      const ox = (Math.random() - 0.5) * 28;
      const oy = (Math.random() - 0.5) * 28;
      const r = 10 + Math.random() * 14;
      sctx.beginPath();
      sctx.arc(pt.x + ox, pt.y + oy, r, 0, Math.PI * 2);
      sctx.fill();
    }

    lastPt = pt;
    strokeCount++;

    if (strokeCount % 5 === 0) {
      burstMagic(clientX, clientY, 5);
    }
    if (strokeCount % 7 === 0) {
      checkScratchProgress();
    }
  }

  function checkScratchProgress() {
    if (!sctx || isRevealed) return;
    const imgData = sctx.getImageData(0, 0, SCRATCH_W, SCRATCH_H).data;
    let total = 0;
    let cleared = 0;
    // Muestrea zona interior del pentágono (rápido y preciso)
    for (let y = 50; y < SCRATCH_H - 24; y += 8) {
      for (let x = 50; x < SCRATCH_W - 50; x += 8) {
        total++;
        const alpha = imgData[(y * SCRATCH_W + x) * 4 + 3];
        if (alpha < 40) cleared++;
      }
    }
    if (total > 0 && cleared / total >= 0.44) {
      revealFrogCard();
    }
  }

  function revealFrogCard() {
    if (isRevealed) return;
    isRevealed = true;
    isScratching = false;
    lastPt = null;
    revealedTimestamp = performance.now();

    card.classList.remove("is-covered");
    card.setAttribute("aria-label", "Toca o desliza para girar el cromo de Rana de Chocolate");
    if (scratchCanvas) scratchCanvas.classList.add("is-revealed");
    if (sectionDesc) sectionDesc.textContent = data.revealedHint;

    const rect = card.getBoundingClientRect();
    burstMagic(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);
  }

  drawScratchFoil();

  /* ------------------------------------------------------------------------
     B. GIRO 3D (SOLO DESPUÉS DE REVELAR: TOCAR O DESLIZAR)
     ------------------------------------------------------------------------ */
  function toggleFlip() {
    if (!isRevealed) return;
    // Evita giro accidental justo al terminar de rasgar
    if (performance.now() - revealedTimestamp < 420) return;

    const flipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(flipped));
    const rect = card.getBoundingClientRect();
    burstMagic(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
  }

  /* ------------------------------------------------------------------------
     C. PARALAJE 3D SUAVE (GIROSCOPIO EN MÓVIL + PUNTERO EN PC)
     ------------------------------------------------------------------------ */
  let targetTiltX = 0;
  let targetTiltY = 0;
  let curTiltX = 0;
  let curTiltY = 0;
  let gyroActive = false;
  let gyroPermissionAsked = false;
  let baseBeta = null;
  let baseGamma = null;

  function clampVal(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function handleDeviceOrientation(e) {
    if (e.beta === null || e.gamma === null) return;
    gyroActive = true;
    if (baseBeta === null) {
      baseBeta = e.beta;
      baseGamma = e.gamma;
    }
    // Ajuste gradual del punto neutro para que siempre sea cómodo al sostener el teléfono
    baseBeta += (e.beta - baseBeta) * 0.012;
    baseGamma += (e.gamma - baseGamma) * 0.012;

    const dBeta = clampVal(e.beta - baseBeta, -28, 28);
    const dGamma = clampVal(e.gamma - baseGamma, -28, 28);

    targetTiltX = clampVal(-dBeta * 0.42, -12, 12);
    targetTiltY = clampVal(dGamma * 0.48, -14, 14);
  }

  function enableGyroscopeIfPossible() {
    if (gyroActive || gyroPermissionAsked) return;
    if (typeof window.DeviceOrientationEvent === "undefined") return;
    gyroPermissionAsked = true;

    if (typeof window.DeviceOrientationEvent.requestPermission === "function") {
      // iOS 13+ Safari requiere permiso dentro de un gesto táctil
      window.DeviceOrientationEvent.requestPermission()
        .then((res) => {
          if (res === "granted") {
            window.addEventListener("deviceorientation", handleDeviceOrientation, { passive: true });
          }
        })
        .catch(() => {});
    } else {
      window.addEventListener("deviceorientation", handleDeviceOrientation, { passive: true });
    }
  }

  // En Android / navegadores sin permiso explícito, activa el giroscopio directamente
  if (
    typeof window.DeviceOrientationEvent !== "undefined" &&
    typeof window.DeviceOrientationEvent.requestPermission !== "function"
  ) {
    window.addEventListener("deviceorientation", handleDeviceOrientation, { passive: true });
  }

  function animateParallax() {
    curTiltX += (targetTiltX - curTiltX) * 0.12;
    curTiltY += (targetTiltY - curTiltY) * 0.12;

    if (tiltLayer) {
      tiltLayer.style.setProperty("--tilt-x", `${curTiltX.toFixed(2)}deg`);
      tiltLayer.style.setProperty("--tilt-y", `${curTiltY.toFixed(2)}deg`);
    }
    card.style.setProperty("--px", `${(curTiltY * 0.8).toFixed(2)}px`);
    card.style.setProperty("--py", `${(-curTiltX * 0.8).toFixed(2)}px`);

    const mx = clampVal(50 + curTiltY * 3.2, 10, 90);
    const my = clampVal(50 - curTiltX * 3.2, 10, 90);
    card.style.setProperty("--mx", `${mx.toFixed(1)}%`);
    card.style.setProperty("--my", `${my.toFixed(1)}%`);

    requestAnimationFrame(animateParallax);
  }

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced) {
    requestAnimationFrame(animateParallax);
  }

  /* ------------------------------------------------------------------------
     D. EVENTOS DE PUNTERO Y TÁCTILES (RASGAR -> VOLTEAR AL TOCAR O DESLIZAR)
     ------------------------------------------------------------------------ */
  let downX = 0;
  let downY = 0;
  let pointerDownOnCard = false;

  card.addEventListener("pointerdown", (e) => {
    enableGyroscopeIfPossible();
    pointerDownOnCard = true;
    downX = e.clientX;
    downY = e.clientY;

    if (!isRevealed) {
      isScratching = true;
      lastPt = null;
      if (card.setPointerCapture) {
        try {
          card.setPointerCapture(e.pointerId);
        } catch (_err) {
          // Ignorar
        }
      }
      scratchAt(e.clientX, e.clientY);
    }
  });

  card.addEventListener("pointermove", (e) => {
    // Paralaje con puntero en PC (cuando no hay giroscopio activo)
    if (!gyroActive && e.pointerType !== "touch") {
      const rect = card.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetTiltY = clampVal(nx * 22, -12, 12);
        targetTiltX = clampVal(-ny * 20, -11, 11);
      }
    }

    if (isScratching && !isRevealed) {
      scratchAt(e.clientX, e.clientY);
    }
  });

  function finishPointer(e) {
    if (!pointerDownOnCard) return;
    pointerDownOnCard = false;

    if (isScratching) {
      isScratching = false;
      lastPt = null;
      checkScratchProgress();
      return;
    }

    if (!isRevealed) return;

    const dx = e.clientX - downX;
    const dy = e.clientY - downY;
    const dist = Math.hypot(dx, dy);

    // Tocar o deslizar horizontalmente para voltear el cromo
    const isTap = dist < 14;
    const isHorizontalSwipe = Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15;
    if (isTap || isHorizontalSwipe) {
      toggleFlip();
    }
  }

  card.addEventListener("pointerup", finishPointer);
  card.addEventListener("pointercancel", () => {
    pointerDownOnCard = false;
    isScratching = false;
    lastPt = null;
  });

  card.addEventListener("pointerleave", () => {
    if (!gyroActive) {
      targetTiltX = 0;
      targetTiltY = 0;
    }
  });

  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!isRevealed) revealFrogCard();
      else toggleFlip();
    }
  });
}

/* ==========================================================================
   7. FONDO MÁGICO DE ESTRELLAS Y CHISPAS DORADAS (CANVAS 1)
   ========================================================================== */
const burstParticles = [];

function burstMagic(x, y, count = 24) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const speed = 1.4 + Math.random() * 3.4;
    burstParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.6,
      life: 1,
      decay: 0.018 + Math.random() * 0.018,
      size: 1.8 + Math.random() * 2.8,
    });
  }
}

function initMagicCanvas() {
  const canvas = document.getElementById("magic-canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let stars = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const starCount = Math.min(75, Math.floor((width * height) / 14000));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.7,
      alpha: 0.2 + Math.random() * 0.7,
      twinkle: 0.005 + Math.random() * 0.015,
      vy: -0.08 - Math.random() * 0.22,
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (const s of stars) {
      s.y += s.vy;
      if (s.y < -4) {
        s.y = height + 4;
        s.x = Math.random() * width;
      }
      s.alpha += s.twinkle;
      if (s.alpha > 0.95 || s.alpha < 0.18) s.twinkle *= -1;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 226, 122, ${s.alpha.toFixed(2)})`;
      ctx.fill();
    }

    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.life -= p.decay;

      if (p.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 226, 130, ${p.life.toFixed(2)})`;
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  resize();
  animate();
}

/* ==========================================================================
   8. CAPA DE PATRONUS EN CANVAS (NUTRIA PLATEADA-AZULADA + FÉNIX DORADO-ÁMBAR)
   - En cuenta regresiva: en móvil se mueven principalmente debajo del reloj.
   - Al llegar a 00:00: se ocultan hasta pulsar "Iniciar", donde se unen en el
     centro y se evaporan en partículas hacia la Bóveda de Gringotts.
   - Tras poner la clave: cada uno pasea por un lado de la página y cada tanto
     uno cruza por debajo del contenido al otro lado a jugar con su compañero,
     volviendo después a su lado y turnándose.
   ========================================================================== */
const PatronusEngine = (() => {
  let canvas = null;
  let ctx = null;
  let W = 0;
  let H = 0;
  let dpr = 1;
  let rafId = null;
  let lastTime = 0;

  // Modos: "countdown" | "awaiting_start" | "converging" | "content_sides" | "idle"
  let mode = "idle";
  let cardRect = null;

  const wisps = [];
  const ripples = [];
  const wakes = [];
  const feathers = [];

  // Juego breve durante la cuenta regresiva
  const playEvent = {
    active: false,
    timer: 0,
    cooldown: 9.5,
    cx: 0,
    cy: 0,
    duration: 4.0,
  };

  // Visita por turnos después de ingresar la clave ("content_sides")
  const sideVisit = {
    phase: "patrol", // "patrol" | "crossing" | "playing" | "returning"
    visitor: "otter", // se alterna: "otter" <-> "phoenix"
    cooldown: 14, // segundos entre visitas
    timer: 0,
    playDuration: 3.6,
    meetX: 0,
    meetY: 0,
  };

  // Transición al pulsar "Iniciar"
  const convergence = {
    t: 0,
    duration: 1.32,
    evaporated: false,
    doneCalled: false,
    onComplete: null,
    flash: 0,
  };

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerpAngle(a, b, t) {
    let diff = b - a;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }

  function isMobileLayout() {
    return W <= 640;
  }

  function updateCardRect() {
    const el = document.getElementById("step-countdown");
    if (el && !el.classList.contains("hidden")) {
      cardRect = el.getBoundingClientRect();
    } else {
      cardRect = null;
    }
  }

  function getBelowBounds() {
    const padX = Math.min(48, W * 0.11);
    const padBottom = 36;
    const minY =
      cardRect && cardRect.bottom > 0
        ? Math.min(H - 95, cardRect.bottom + 36)
        : H * 0.54;
    const maxY = Math.max(minY + 42, H - padBottom);
    return { xMin: padX, xMax: W - padX, yMin: minY, yMax: maxY };
  }

  // En móvil (cuenta regresiva), ambos pasean principalmente debajo del reloj para verse claros
  function pickCountdownPoint(preferBelow = true) {
    updateCardRect();
    const below = getBelowBounds();

    if (isMobileLayout() || !cardRect || cardRect.left < 95) {
      return {
        x: rand(below.xMin, below.xMax),
        y: rand(below.yMin, below.yMax),
      };
    }

    const zones = [
      { weight: preferBelow ? 5.2 : 3.6, ...below },
      {
        weight: 2.0,
        xMin: 36,
        xMax: cardRect.left - 26,
        yMin: Math.max(92, cardRect.top),
        yMax: Math.min(H - 36, cardRect.bottom + 90),
      },
      {
        weight: 2.0,
        xMin: cardRect.right + 26,
        xMax: W - 36,
        yMin: Math.max(76, cardRect.top),
        yMax: Math.min(H - 36, cardRect.bottom + 90),
      },
    ];

    const totalW = zones.reduce((s, z) => s + z.weight, 0);
    let r = Math.random() * totalW;
    let chosen = zones[0];
    for (const z of zones) {
      r -= z.weight;
      if (r <= 0) {
        chosen = z;
        break;
      }
    }

    return {
      x: rand(Math.min(chosen.xMin, chosen.xMax), Math.max(chosen.xMin, chosen.xMax)),
      y: rand(Math.min(chosen.yMin, chosen.yMax), Math.max(chosen.yMin, chosen.yMax)),
    };
  }

  // Carriles laterales tras poner la clave (izquierda: nutria, derecha: fénix)
  function pickSideLanePoint(side) {
    const contentWidth = Math.min(560, W - 32);
    const colLeft = (W - contentWidth) * 0.5;
    const colRight = colLeft + contentWidth;
    const yMin = 104;
    const yMax = Math.max(yMin + 80, H - 56);

    if (side === "left") {
      if (colLeft > 84) {
        return { x: rand(34, colLeft - 26), y: rand(yMin, yMax) };
      }
      // En móvil vertical: borde izquierdo suave
      return { x: rand(16, Math.min(54, W * 0.15)), y: rand(yMin, yMax) };
    } else {
      if (W - colRight > 84) {
        return { x: rand(colRight + 26, W - 34), y: rand(yMin, yMax) };
      }
      // En móvil vertical: borde derecho suave
      return { x: rand(Math.max(W - 54, W * 0.85), W - 16), y: rand(yMin, yMax) };
    }
  }

  function spawnWisp(x, y, vx, vy, palette, size = 2.4, life = 1.0) {
    if (wisps.length > 260) return;
    wisps.push({
      x,
      y,
      vx,
      vy,
      palette,
      size,
      life,
      maxLife: life,
      drag: 0.975,
    });
  }

  function spawnWake(x, y, angle) {
    if (wakes.length > 42) return;
    wakes.push({
      x,
      y,
      angle,
      age: 0,
      duration: rand(0.95, 1.35),
      scale: W < 480 ? 0.85 : 1.0,
    });
  }

  function spawnRipple(x, y, scale = 1) {
    ripples.push({
      x,
      y,
      rx: 8 * scale,
      maxRx: 52 * scale,
      alpha: 0.85,
      age: 0,
      duration: 1.6,
    });
    for (let i = 0; i < 10; i++) {
      const ang = rand(-Math.PI, 0);
      const spd = rand(18, 56) * scale;
      spawnWisp(
        x + rand(-10, 10),
        y + rand(-3, 3),
        Math.cos(ang) * spd,
        Math.sin(ang) * spd - 12,
        "otter",
        rand(1.5, 3.0),
        rand(0.6, 1.15)
      );
    }
  }

  function spawnPhoenixFeathers(x, y) {
    const count = Math.random() < 0.5 ? 2 : 3;
    for (let i = 0; i < count; i++) {
      feathers.push({
        x: x + rand(-16, 16),
        y: y + rand(-12, 12),
        vx: rand(-14, 14),
        vy: rand(12, 24),
        rot: rand(-0.6, 0.6),
        swayPhase: rand(0, Math.PI * 2),
        swaySpeed: rand(1.8, 2.8),
        size: rand(11, 16),
        age: 0,
        duration: rand(3.0, 4.4),
      });
    }
  }

  /* ------------------------------------------------------------------------
     NUTRIA PATRONUS (Plateado-azulado luminoso / perla)
     ------------------------------------------------------------------------ */
  const otter = {
    x: 0,
    y: 0,
    vx: 40,
    vy: 0,
    angle: 0,
    speed: 62,
    tx: 0,
    ty: 0,
    state: "roaming",
    stateTimer: 11,
    alpha: 0,
    swimPhase: 0,
    wakeTimer: 0,
    diveX: 0,
    diveY: 0,
    trail: [],

    reset(pt, nextPt) {
      this.x = pt.x;
      this.y = pt.y;
      this.angle = rand(-0.5, 0.5);
      this.vx = Math.cos(this.angle) * this.speed;
      this.vy = Math.sin(this.angle) * this.speed;
      this.tx = nextPt.x;
      this.ty = nextPt.y;
      this.state = "roaming";
      this.stateTimer = rand(9, 14);
      this.alpha = 0;
      this.wakeTimer = 0;
      this.trail = Array.from({ length: 16 }, () => ({ x: this.x, y: this.y }));
    },

    updateTrail(dt = 0.016, emitWake = false) {
      if (this.trail.length === 0) {
        this.trail = Array.from({ length: 16 }, () => ({ x: this.x, y: this.y }));
      }
      this.trail[0].x = this.x;
      this.trail[0].y = this.y;
      const segLen = W < 480 ? 4.4 : 5.2;

      // Columna vertebral fluida sin ondulación brusca lateral (solo sigue la curva real del giro)
      for (let i = 1; i < this.trail.length; i++) {
        const prev = this.trail[i - 1];
        const cur = this.trail[i];
        const dx = cur.x - prev.x;
        const dy = cur.y - prev.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        cur.x = prev.x + (dx / dist) * segLen;
        cur.y = prev.y + (dy / dist) * segLen;
      }

      // Pequeña estela de agua ondulándose a su paso
      if (emitWake && this.alpha > 0.25) {
        this.wakeTimer -= dt;
        if (this.wakeTimer <= 0) {
          const anchor = this.trail[3] || this;
          spawnWake(anchor.x, anchor.y, this.angle);
          this.wakeTimer = rand(0.22, 0.32);
        }
      }
    },

    steerToward(targetX, targetY, dt, speedScale = 1, turnRate = 2.4, avoidCard = true) {
      let desired = Math.atan2(targetY - this.y, targetX - this.x);

      if (avoidCard && mode === "countdown" && cardRect) {
        if (isMobileLayout()) {
          // En móvil mantenemos a la nutria debajo del conteo regresivo
          const floorY = cardRect.bottom + 26;
          if (this.y < floorY) {
            desired = Math.atan2(floorY + 40 - this.y, this.tx - this.x);
          }
        } else {
          const cx = (cardRect.left + cardRect.right) * 0.5;
          const cy = (cardRect.top + cardRect.bottom) * 0.5;
          const inX = this.x > cardRect.left + 12 && this.x < cardRect.right - 12;
          const inY = this.y > cardRect.top + 12 && this.y < cardRect.bottom - 12;
          if (inX && inY) {
            desired = Math.atan2(this.y - cy, this.x - cx);
          }
        }
      }

      this.angle = lerpAngle(this.angle, desired, Math.min(1, dt * turnRate));
      const spd = this.speed * speedScale;
      this.vx = Math.cos(this.angle) * spd;
      this.vy = Math.sin(this.angle) * spd;
      this.x += this.vx * dt;
      this.y += this.vy * dt;

      if (mode === "countdown" && isMobileLayout() && cardRect) {
        this.y = clamp(this.y, cardRect.bottom + 18, H - 20);
        this.x = clamp(this.x, 22, W - 22);
      }
    },

    updateCountdown(dt) {
      this.swimPhase += dt * 3.1;

      if (this.state === "roaming") {
        this.alpha = Math.min(0.9, this.alpha + dt * 0.95);
        this.stateTimer -= dt;

        if (playEvent.active) {
          const orbitAng = playEvent.timer * 2.05;
          const rad = W < 480 ? 38 : 50;
          const px = playEvent.cx + Math.cos(orbitAng) * rad;
          const py = playEvent.cy + Math.sin(orbitAng * 1.2) * (rad * 0.65);
          this.steerToward(px, py, dt, 1.18, 3.6);
        } else {
          if (Math.hypot(this.tx - this.x, this.ty - this.y) < 36) {
            const pt = pickCountdownPoint(true);
            this.tx = pt.x;
            this.ty = pt.y;
          }
          this.steerToward(this.tx, this.ty, dt, 0.98, 2.0);
        }

        this.updateTrail(dt, true);

        if (Math.random() < dt * 14) {
          const tailPt = this.trail[Math.min(this.trail.length - 1, 10)];
          spawnWisp(
            tailPt.x + rand(-4, 4),
            tailPt.y + rand(-4, 4),
            rand(-9, 9),
            rand(-10, 6),
            "otter",
            rand(1.3, 2.4),
            rand(0.55, 1.0)
          );
        }

        if (this.stateTimer <= 0 && !playEvent.active) {
          const below = getBelowBounds();
          this.state = "submerging";
          this.stateTimer = 1.2;
          this.diveX = clamp(this.x + Math.cos(this.angle) * 20, below.xMin, below.xMax);
          this.diveY = clamp(this.y + 16, below.yMin, H - 28);
          spawnRipple(this.diveX, this.diveY, 1.0);
        }
      } else if (this.state === "submerging") {
        this.stateTimer -= dt;
        this.steerToward(this.diveX, this.diveY + 12, dt, 0.72, 3.8, false);
        this.updateTrail(dt, false);
        this.alpha = clamp(this.stateTimer / 1.05, 0, 0.9);

        if (Math.random() < dt * 22) {
          spawnWisp(
            this.x + rand(-8, 8),
            this.diveY + rand(-3, 3),
            rand(-22, 22),
            rand(-26, -6),
            "otter",
            rand(1.4, 2.6),
            rand(0.5, 0.95)
          );
        }

        if (this.stateTimer <= 0) {
          this.state = "hidden";
          this.stateTimer = rand(2.8, 4.6);
          this.alpha = 0;
        }
      } else if (this.state === "hidden") {
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          const spot = pickCountdownPoint(true);
          this.diveX = spot.x;
          this.diveY = spot.y;
          this.x = spot.x;
          this.y = spot.y + 10;
          this.angle = rand(-Math.PI * 0.75, -Math.PI * 0.25);
          this.trail = Array.from({ length: 16 }, () => ({ x: this.x, y: this.y }));
          const next = pickCountdownPoint(true);
          this.tx = next.x;
          this.ty = next.y;
          this.state = "emerging";
          this.stateTimer = 1.25;
          spawnRipple(this.diveX, this.diveY, 1.05);
        }
      } else if (this.state === "emerging") {
        this.stateTimer -= dt;
        const progress = 1 - clamp(this.stateTimer / 1.25, 0, 1);
        this.alpha = progress * 0.9;
        this.steerToward(this.tx, this.ty, dt, 0.9, 2.2);
        this.updateTrail(dt, true);

        if (Math.random() < dt * 20) {
          spawnWisp(
            this.x + rand(-6, 6),
            this.y + rand(-6, 6),
            rand(-18, 18),
            rand(-24, 4),
            "otter",
            rand(1.4, 2.5),
            rand(0.55, 0.95)
          );
        }

        if (this.stateTimer <= 0) {
          this.state = "roaming";
          this.stateTimer = rand(10, 15);
        }
      }
    },

    updateAwaiting(dt) {
      this.swimPhase += dt * 3.1;
      if (this.state === "roaming" || this.state === "emerging") {
        this.state = "submerging";
        this.stateTimer = 0.9;
        this.diveX = this.x;
        this.diveY = this.y + 10;
        spawnRipple(this.diveX, this.diveY, 0.85);
      }
      if (this.state === "submerging") {
        this.stateTimer -= dt;
        this.alpha = Math.max(0, this.alpha - dt * 1.4);
        this.y += 18 * dt;
        this.updateTrail(dt, false);
        if (this.alpha <= 0.01) {
          this.state = "hidden";
        }
      }
    },

    draw(c) {
      if (this.alpha <= 0.01 || this.trail.length < 10) return;
      const s = W < 480 ? 0.88 : 1.04;
      const a = this.alpha;

      c.save();
      c.globalCompositeOperation = "lighter";

      // 1. Halo de bruma plateada-azulada alrededor del cuerpo (acorde al estilo del fénix)
      for (let i = 0; i < this.trail.length; i += 3) {
        const pt = this.trail[i];
        const t = i / (this.trail.length - 1);
        const r = 20 * (1 - t * 0.5) * s;
        const grad = c.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, r);
        grad.addColorStop(0, `rgba(220, 246, 255, ${(a * 0.25 * (1 - t * 0.55)).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(130, 204, 255, ${(a * 0.13 * (1 - t * 0.65)).toFixed(3)})`);
        grad.addColorStop(1, "rgba(110, 185, 245, 0)");
        c.fillStyle = grad;
        c.beginPath();
        c.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        c.fill();
      }

      // 2. Cuerpo mamífero unificado visto desde arriba (las 4 patitas nacen de la misma silueta sin cortes)
      const widths = [
        4.4, // 0: base cabeza
        4.2, // 1: cuello definido
        6.0, // 2: pecho
        7.3, // 3: hombros (de aquí nacen las patas delanteras)
        7.2, // 4: torso superior
        6.4, // 5: cintura
        6.8, // 6: cadera redondeada
        6.2, // 7: base trasera (de aquí nacen las patas traseras)
        4.6, // 8: base gruesa de la cola
        3.7, // 9: cola
        2.9, // 10
        2.2, // 11
        1.6, // 12
        1.1, // 13
        0.7, // 14
        0.3, // 15: punta de cola
      ];
      const leftPts = [];
      const rightPts = [];
      const norms = [];
      const tangs = [];

      for (let i = 0; i < this.trail.length; i++) {
        const cur = this.trail[i];
        const prev = this.trail[Math.max(0, i - 1)];
        const next = this.trail[Math.min(this.trail.length - 1, i + 1)];
        const dx = prev.x - next.x;
        const dy = prev.y - next.y;
        const len = Math.hypot(dx, dy) || 1;
        const tx = dx / len;
        const ty = dy / len;
        const nx = -ty;
        const ny = tx;
        const w = (widths[i] || 1) * s;
        tangs.push({ x: tx, y: ty });
        norms.push({ x: nx, y: ny });
        leftPts.push({ x: cur.x + nx * w, y: cur.y + ny * w });
        rightPts.push({ x: cur.x - nx * w, y: cur.y - ny * w });
      }

      // Patita definida integrada orgánicamente en la misma silueta del cuerpo (con curva de nado)
      const drawPawLobe = (sideSign, segIdx, outReach, fwdOffset, amp, phaseOffset, reverseDir) => {
        const cur = this.trail[segIdx];
        const n = norms[segIdx];
        const t = tangs[segIdx];
        const stroke = Math.sin(this.swimPhase + phaseOffset) * sideSign;
        const reach = (widths[segIdx] + outReach + stroke * amp * 0.28) * s;
        const sweep = (fwdOffset + stroke * amp) * s;
        const baseW = widths[segIdx] * s;

        // Punta definida de la patita (las traseras barridas hacia atrás al nadar)
        const tipX = cur.x + n.x * sideSign * reach + t.x * sweep;
        const tipY = cur.y + n.y * sideSign * reach + t.y * sweep;

        // Curvas cúbicas para definir la patita sin verse chata ni separada del cuerpo
        const leadDir = reverseDir ? -1 : 1;
        const c1x = cur.x + n.x * sideSign * (baseW + outReach * 0.55 * s) + t.x * (sweep * 0.45 + leadDir * 2.2 * s);
        const c1y = cur.y + n.y * sideSign * (baseW + outReach * 0.55 * s) + t.y * (sweep * 0.45 + leadDir * 2.2 * s);
        const c2x = tipX + t.x * (leadDir * 1.9 * s);
        const c2y = tipY + t.y * (leadDir * 1.9 * s);

        const c3x = tipX - t.x * (leadDir * 2.1 * s);
        const c3y = tipY - t.y * (leadDir * 2.1 * s);
        const c4x = cur.x + n.x * sideSign * (baseW + outReach * 0.22 * s) + t.x * (sweep * 0.6 - leadDir * 1.8 * s);
        const c4y = cur.y + n.y * sideSign * (baseW + outReach * 0.22 * s) + t.y * (sweep * 0.6 - leadDir * 1.8 * s);

        const nextIdx = reverseDir ? segIdx - 1 : segIdx + 1;
        const endPt = sideSign === 1 ? leftPts[nextIdx] : rightPts[nextIdx];

        c.bezierCurveTo(c1x, c1y, c2x, c2y, tipX, tipY);
        c.bezierCurveTo(c3x, c3y, c4x, c4y, endPt.x, endPt.y);
      };

      c.beginPath();
      c.moveTo(leftPts[0].x, leftPts[0].y);
      for (let i = 1; i < leftPts.length; i++) {
        if (i === 3) {
          c.lineTo(leftPts[2].x, leftPts[2].y);
          // Patas delanteras: un poco más definidas y con suave movimiento de brazada
          drawPawLobe(1, 3, 6.0, -0.4, 2.7, 0, false);
          i = 4;
        } else if (i === 7) {
          c.lineTo(leftPts[6].x, leftPts[6].y);
          // Patas traseras: estiradas ligeramente hacia atrás como aletas al nadar
          drawPawLobe(1, 7, 5.2, -7.2, 0.9, Math.PI * 0.85, false);
          i = 8;
        } else {
          c.lineTo(leftPts[i].x, leftPts[i].y);
        }
      }

      for (let i = rightPts.length - 1; i >= 0; i--) {
        if (i === 7) {
          c.lineTo(rightPts[8].x, rightPts[8].y);
          drawPawLobe(-1, 7, 5.2, -7.2, 0.9, Math.PI * 0.85, true);
          i = 6;
        } else if (i === 3) {
          c.lineTo(rightPts[4].x, rightPts[4].y);
          drawPawLobe(-1, 3, 6.0, -0.4, 2.7, 0, true);
          i = 2;
        } else {
          c.lineTo(rightPts[i].x, rightPts[i].y);
        }
      }
      c.closePath();

      const bodyGrad = c.createLinearGradient(
        this.trail[0].x,
        this.trail[0].y,
        this.trail[this.trail.length - 1].x,
        this.trail[this.trail.length - 1].y
      );
      bodyGrad.addColorStop(0, `rgba(246, 253, 255, ${(a * 0.88).toFixed(3)})`);
      bodyGrad.addColorStop(0.42, `rgba(186, 232, 255, ${(a * 0.72).toFixed(3)})`);
      bodyGrad.addColorStop(0.75, `rgba(136, 208, 252, ${(a * 0.44).toFixed(3)})`);
      bodyGrad.addColorStop(1, `rgba(115, 192, 248, ${(a * 0.1).toFixed(3)})`);
      c.fillStyle = bodyGrad;
      c.fill();

      c.strokeStyle = `rgba(240, 251, 255, ${(a * 0.62).toFixed(3)})`;
      c.lineWidth = 1.15 * s;
      c.stroke();

      // 3. Cabeza de nutria vista desde arriba (cráneo redondeado, hocico, dos orejitas y bigotes)
      const head = this.trail[0];
      const neck = this.trail[1];
      const headAng = Math.atan2(head.y - neck.y, head.x - neck.x);

      c.save();
      c.translate(head.x, head.y);
      c.rotate(headAng);

      // Dos orejitas redondas simétricas a los lados de la cabeza
      c.fillStyle = `rgba(222, 246, 255, ${(a * 0.9).toFixed(3)})`;
      c.beginPath();
      c.ellipse(-1.2 * s, -5.8 * s, 2.3 * s, 2.1 * s, -0.35, 0, Math.PI * 2);
      c.ellipse(-1.2 * s, 5.8 * s, 2.3 * s, 2.1 * s, 0.35, 0, Math.PI * 2);
      c.fill();

      // Cráneo redondeado y ancho de nutria
      c.fillStyle = `rgba(246, 253, 255, ${(a * 0.94).toFixed(3)})`;
      c.beginPath();
      c.ellipse(2.6 * s, 0, 6.8 * s, 5.7 * s, 0, 0, Math.PI * 2);
      c.fill();

      // Hocico redondeado frontal
      c.fillStyle = `rgba(250, 254, 255, ${(a * 0.96).toFixed(3)})`;
      c.beginPath();
      c.ellipse(7.8 * s, 0, 3.2 * s, 3.4 * s, 0, 0, Math.PI * 2);
      c.fill();

      // Naricita sutil azul perlado
      c.fillStyle = `rgba(130, 198, 248, ${(a * 0.85).toFixed(3)})`;
      c.beginPath();
      c.ellipse(10.3 * s, 0, 1.15 * s, 1.45 * s, 0, 0, Math.PI * 2);
      c.fill();

      // Bigotes finísimos hacia los costados
      c.strokeStyle = `rgba(240, 251, 255, ${(a * 0.56).toFixed(3)})`;
      c.lineWidth = 0.75 * s;
      [-1, 1].forEach((side) => {
        c.beginPath();
        c.moveTo(8.0 * s, side * 2.2 * s);
        c.lineTo(10.8 * s, side * 6.8 * s);
        c.moveTo(7.0 * s, side * 2.8 * s);
        c.lineTo(8.4 * s, side * 8.0 * s);
        c.moveTo(5.8 * s, side * 3.0 * s);
        c.lineTo(5.6 * s, side * 7.6 * s);
        c.stroke();
      });

      c.restore();
      c.restore();
    },
  };

  /* ------------------------------------------------------------------------
     FÉNIX PATRONUS (Dorado-ámbar luminoso, cálido y armonioso)
     ------------------------------------------------------------------------ */
  const phoenix = {
    x: 0,
    y: 0,
    vx: -42,
    vy: 0,
    angle: Math.PI,
    speed: 66,
    tx: 0,
    ty: 0,
    state: "roaming",
    stateTimer: 13,
    alpha: 0,
    scaleFactor: 1,
    wingPhase: 0,
    tail: [],

    reset(pt, nextPt) {
      this.x = pt.x;
      this.y = pt.y;
      this.angle = rand(-Math.PI, Math.PI);
      this.vx = Math.cos(this.angle) * this.speed;
      this.vy = Math.sin(this.angle) * this.speed;
      this.tx = nextPt.x;
      this.ty = nextPt.y;
      this.state = "roaming";
      this.stateTimer = rand(11, 16);
      this.alpha = 0;
      this.scaleFactor = 1;
      this.tail = Array.from({ length: 14 }, () => ({ x: this.x, y: this.y }));
    },

    updateTail() {
      if (this.tail.length === 0) {
        this.tail = Array.from({ length: 14 }, () => ({ x: this.x, y: this.y }));
      }
      this.tail[0].x = this.x - Math.cos(this.angle) * 8;
      this.tail[0].y = this.y - Math.sin(this.angle) * 8;
      const segLen = W < 480 ? 4.8 : 5.8;

      for (let i = 1; i < this.tail.length; i++) {
        const prev = this.tail[i - 1];
        const cur = this.tail[i];
        const dx = cur.x - prev.x;
        const dy = cur.y - prev.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        cur.x = prev.x + (dx / dist) * segLen;
        cur.y = prev.y + (dy / dist) * segLen;
      }
    },

    steerToward(targetX, targetY, dt, speedScale = 1, turnRate = 2.4, avoidCard = true) {
      let desired = Math.atan2(targetY - this.y, targetX - this.x);

      if (avoidCard && mode === "countdown" && cardRect) {
        if (isMobileLayout()) {
          const floorY = cardRect.bottom + 26;
          if (this.y < floorY) {
            desired = Math.atan2(floorY + 40 - this.y, this.tx - this.x);
          }
        } else {
          const cx = (cardRect.left + cardRect.right) * 0.5;
          const cy = (cardRect.top + cardRect.bottom) * 0.5;
          const inX = this.x > cardRect.left + 12 && this.x < cardRect.right - 12;
          const inY = this.y > cardRect.top + 12 && this.y < cardRect.bottom - 12;
          if (inX && inY) {
            desired = Math.atan2(this.y - cy, this.x - cx);
          }
        }
      }

      this.angle = lerpAngle(this.angle, desired, Math.min(1, dt * turnRate));
      const spd = this.speed * speedScale;
      this.vx = Math.cos(this.angle) * spd;
      this.vy = Math.sin(this.angle) * spd;
      this.x += this.vx * dt;
      this.y += this.vy * dt;

      if (mode === "countdown" && isMobileLayout() && cardRect) {
        this.y = clamp(this.y, cardRect.bottom + 18, H - 20);
        this.x = clamp(this.x, 22, W - 22);
      }
    },

    dissolveIntoSparks(dropFeathers = true) {
      for (let i = 0; i < 28; i++) {
        const ang = rand(0, Math.PI * 2);
        const spd = rand(16, 72);
        spawnWisp(
          this.x + rand(-10, 10),
          this.y + rand(-10, 10),
          Math.cos(ang) * spd,
          Math.sin(ang) * spd - 8,
          "phoenix",
          rand(1.6, 3.3),
          rand(0.7, 1.35)
        );
      }
      if (dropFeathers) {
        spawnPhoenixFeathers(this.x, this.y);
      }
    },

    updateCountdown(dt) {
      this.wingPhase += dt * 5.6;

      if (this.state === "roaming") {
        this.alpha = Math.min(0.9, this.alpha + dt * 0.9);
        this.scaleFactor = 1;
        this.stateTimer -= dt;

        if (playEvent.active) {
          const orbitAng = playEvent.timer * 2.15 + Math.PI;
          const rad = W < 480 ? 38 : 50;
          const px = playEvent.cx + Math.cos(orbitAng) * rad;
          const py = playEvent.cy + Math.sin(orbitAng * 1.3) * (rad * 0.65);
          this.steerToward(px, py, dt, 1.24, 4.2);
        } else {
          if (Math.hypot(this.tx - this.x, this.ty - this.y) < 38) {
            const pt = pickCountdownPoint(true);
            this.tx = pt.x;
            this.ty = pt.y;
          }
          this.steerToward(this.tx, this.ty, dt, 1.0, 2.2);
        }

        this.updateTail();

        if (Math.random() < dt * 18) {
          const tip = this.tail[Math.min(this.tail.length - 1, 7)];
          spawnWisp(
            tip.x + rand(-6, 6),
            tip.y + rand(-6, 6),
            rand(-12, 12),
            rand(-10, 10),
            "phoenix",
            rand(1.3, 2.6),
            rand(0.55, 1.1)
          );
        }

        if (this.stateTimer <= 0 && !playEvent.active) {
          this.state = "dissolving";
          this.stateTimer = 1.15;
          this.dissolveIntoSparks(true);
        }
      } else if (this.state === "dissolving") {
        this.stateTimer -= dt;
        this.x += this.vx * 0.35 * dt;
        this.y += this.vy * 0.35 * dt - 8 * dt;
        this.alpha = clamp(this.stateTimer / 1.0, 0, 0.9);
        this.scaleFactor = 1 + (1 - this.alpha) * 0.18;
        this.updateTail();

        if (Math.random() < dt * 26) {
          spawnWisp(
            this.x + rand(-12, 12),
            this.y + rand(-12, 12),
            rand(-26, 26),
            rand(-28, 6),
            "phoenix",
            rand(1.5, 2.8),
            rand(0.6, 1.1)
          );
        }

        if (this.stateTimer <= 0) {
          this.state = "hidden";
          this.stateTimer = rand(3.2, 5.0);
          this.alpha = 0;
        }
      } else if (this.state === "hidden") {
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          const spot = pickCountdownPoint(true);
          this.x = spot.x;
          this.y = spot.y;
          this.angle = rand(-Math.PI, Math.PI);
          this.tail = Array.from({ length: 14 }, () => ({ x: this.x, y: this.y }));
          const next = pickCountdownPoint(true);
          this.tx = next.x;
          this.ty = next.y;
          this.state = "reborn";
          this.stateTimer = 1.35;
          this.alpha = 0;
          this.scaleFactor = 0.55;

          for (let i = 0; i < 18; i++) {
            const ang = (Math.PI * 2 * i) / 18;
            spawnWisp(
              this.x + Math.cos(ang) * 26,
              this.y + Math.sin(ang) * 26,
              -Math.cos(ang) * 22,
              -Math.sin(ang) * 22,
              "phoenix",
              rand(1.6, 2.8),
              rand(0.6, 1.0)
            );
          }
        }
      } else if (this.state === "reborn") {
        this.stateTimer -= dt;
        const p = 1 - clamp(this.stateTimer / 1.35, 0, 1);
        this.alpha = p * 0.9;
        this.scaleFactor = 0.55 + p * 0.45;
        this.steerToward(this.tx, this.ty, dt, 0.85, 2.5);
        this.updateTail();

        if (this.stateTimer <= 0) {
          this.state = "roaming";
          this.stateTimer = rand(11, 17);
          this.scaleFactor = 1;
        }
      }
    },

    updateAwaiting(dt) {
      this.wingPhase += dt * 5.6;
      if (this.state === "roaming" || this.state === "reborn") {
        this.state = "dissolving";
        this.stateTimer = 0.8;
        this.dissolveIntoSparks(false);
      }
      if (this.state === "dissolving") {
        this.stateTimer -= dt;
        this.alpha = Math.max(0, this.alpha - dt * 1.5);
        this.updateTail();
        if (this.alpha <= 0.01) {
          this.state = "hidden";
        }
      }
    },

    draw(c) {
      if (this.alpha <= 0.01) return;
      const baseScale = (W < 480 ? 0.84 : 1.0) * this.scaleFactor;
      const flap = Math.sin(this.wingPhase);
      const wingSpan = (24 + flap * 9) * baseScale;
      const wingSweep = (-6 + flap * 11) * baseScale;

      c.save();
      c.globalCompositeOperation = "lighter";

      if (this.tail.length >= 4) {
        [-1, 0, 1].forEach((ribbon) => {
          c.beginPath();
          for (let i = 0; i < this.tail.length; i++) {
            const pt = this.tail[i];
            const spread = ribbon * (1.8 + i * 0.55) * baseScale;
            const sway = Math.sin(this.wingPhase * 0.85 - i * 0.5 + ribbon) * (1.2 + i * 0.25);
            const perpAng = this.angle + Math.PI * 0.5;
            const rx = pt.x + Math.cos(perpAng) * (spread + sway);
            const ry = pt.y + Math.sin(perpAng) * (spread + sway);
            if (i === 0) c.moveTo(rx, ry);
            else c.lineTo(rx, ry);
          }
          const tGrad = c.createLinearGradient(
            this.tail[0].x,
            this.tail[0].y,
            this.tail[this.tail.length - 1].x,
            this.tail[this.tail.length - 1].y
          );
          tGrad.addColorStop(0, `rgba(255, 232, 165, ${(this.alpha * 0.7).toFixed(3)})`);
          tGrad.addColorStop(0.55, `rgba(240, 174, 68, ${(this.alpha * 0.42).toFixed(3)})`);
          tGrad.addColorStop(1, "rgba(218, 130, 38, 0)");
          c.strokeStyle = tGrad;
          c.lineWidth = (ribbon === 0 ? 2.4 : 1.45) * baseScale;
          c.lineCap = "round";
          c.stroke();
        });
      }

      const halo = c.createRadialGradient(this.x, this.y, 0, this.x, this.y, 32 * baseScale);
      halo.addColorStop(0, `rgba(255, 240, 190, ${(this.alpha * 0.34).toFixed(3)})`);
      halo.addColorStop(0.5, `rgba(240, 172, 62, ${(this.alpha * 0.16).toFixed(3)})`);
      halo.addColorStop(1, "rgba(212, 135, 38, 0)");
      c.fillStyle = halo;
      c.beginPath();
      c.arc(this.x, this.y, 32 * baseScale, 0, Math.PI * 2);
      c.fill();

      c.translate(this.x, this.y);
      c.rotate(this.angle);

      [-1, 1].forEach((side) => {
        c.beginPath();
        c.moveTo(4 * baseScale, 0);
        c.bezierCurveTo(
          (8 + flap * 4) * baseScale,
          side * wingSpan * 0.55,
          wingSweep - 2 * baseScale,
          side * wingSpan,
          wingSweep - 16 * baseScale,
          side * wingSpan * 0.72
        );
        c.quadraticCurveTo(-10 * baseScale, side * wingSpan * 0.32, -7 * baseScale, 0);
        c.closePath();

        const wGrad = c.createLinearGradient(4 * baseScale, 0, wingSweep - 14 * baseScale, side * wingSpan);
        wGrad.addColorStop(0, `rgba(255, 246, 208, ${(this.alpha * 0.85).toFixed(3)})`);
        wGrad.addColorStop(0.55, `rgba(246, 194, 88, ${(this.alpha * 0.55).toFixed(3)})`);
        wGrad.addColorStop(1, `rgba(224, 138, 42, ${(this.alpha * 0.16).toFixed(3)})`);
        c.fillStyle = wGrad;
        c.fill();

        c.strokeStyle = `rgba(255, 238, 180, ${(this.alpha * 0.6).toFixed(3)})`;
        c.lineWidth = 1.1 * baseScale;
        c.stroke();
      });

      c.fillStyle = `rgba(255, 248, 220, ${(this.alpha * 0.92).toFixed(3)})`;
      c.beginPath();
      c.ellipse(0, 0, 10.5 * baseScale, 3.6 * baseScale, 0, 0, Math.PI * 2);
      c.fill();

      c.beginPath();
      c.arc(11.5 * baseScale, 0, 3.1 * baseScale, 0, Math.PI * 2);
      c.fill();

      c.beginPath();
      c.moveTo(14 * baseScale, -1.2 * baseScale);
      c.lineTo(18 * baseScale, 0);
      c.lineTo(14 * baseScale, 1.2 * baseScale);
      c.closePath();
      c.fillStyle = `rgba(255, 225, 130, ${(this.alpha * 0.9).toFixed(3)})`;
      c.fill();

      c.strokeStyle = `rgba(255, 236, 170, ${(this.alpha * 0.78).toFixed(3)})`;
      c.lineWidth = 1.15 * baseScale;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(10.5 * baseScale, -1.4 * baseScale);
      c.quadraticCurveTo(6 * baseScale, -6 * baseScale, 1.5 * baseScale, -4.2 * baseScale);
      c.moveTo(10.5 * baseScale, 1.4 * baseScale);
      c.quadraticCurveTo(6 * baseScale, 6 * baseScale, 1.5 * baseScale, 4.2 * baseScale);
      c.stroke();

      c.restore();
    },
  };

  /* ------------------------------------------------------------------------
     MODO POST-CLAVE: UN PATRONUS DE CADA LADO + VISITAS POR TURNOS CADA TANTO
     ------------------------------------------------------------------------ */
  function updateContentSides(dt) {
    otter.swimPhase += dt * 2.6;
    phoenix.wingPhase += dt * 5.2;
    otter.alpha = Math.min(0.76, otter.alpha + dt * 0.75);
    phoenix.alpha = Math.min(0.78, phoenix.alpha + dt * 0.75);
    phoenix.scaleFactor = 1;

    const visitorObj = sideVisit.visitor === "otter" ? otter : phoenix;
    const hostObj = sideVisit.visitor === "otter" ? phoenix : otter;
    const visitorHomeSide = sideVisit.visitor === "otter" ? "left" : "right";
    const hostSide = sideVisit.visitor === "otter" ? "right" : "left";

    if (sideVisit.phase === "patrol") {
      // Cada uno pasea suavemente por su propio lado
      if (Math.hypot(otter.tx - otter.x, otter.ty - otter.y) < 30) {
        const pt = pickSideLanePoint("left");
        otter.tx = pt.x;
        otter.ty = pt.y;
      }
      if (Math.hypot(phoenix.tx - phoenix.x, phoenix.ty - phoenix.y) < 32) {
        const pt = pickSideLanePoint("right");
        phoenix.tx = pt.x;
        phoenix.ty = pt.y;
      }

      otter.steerToward(otter.tx, otter.ty, dt, 0.82, 2.4, false);
      phoenix.steerToward(phoenix.tx, phoenix.ty, dt, 0.84, 2.3, false);

      sideVisit.cooldown -= dt;
      if (sideVisit.cooldown <= 0) {
        // Inicia una visita ocasional hacia el otro lado pasando por debajo del contenido
        sideVisit.phase = "crossing";
        sideVisit.timer = 0;
        const meet = pickSideLanePoint(hostSide);
        sideVisit.meetX = meet.x;
        sideVisit.meetY = clamp(hostObj.y, 130, H - 110);
        visitorObj.tx = sideVisit.meetX;
        visitorObj.ty = sideVisit.meetY;
        hostObj.tx = sideVisit.meetX;
        hostObj.ty = sideVisit.meetY;
      }
    } else if (sideVisit.phase === "crossing") {
      // El visitante cruza ágilmente por debajo del contenido hacia el compañero
      const crossSpeed = Math.max(3.1, W / 185);
      visitorObj.steerToward(sideVisit.meetX, sideVisit.meetY, dt, crossSpeed, 6.8, false);
      hostObj.steerToward(sideVisit.meetX, sideVisit.meetY, dt, 0.95, 3.0, false);

      if (Math.random() < dt * 28) {
        spawnWisp(
          visitorObj.x + rand(-5, 5),
          visitorObj.y + rand(-5, 5),
          rand(-14, 14),
          rand(-14, 14),
          sideVisit.visitor === "otter" ? "otter" : "phoenix",
          rand(1.4, 2.5),
          0.65
        );
      }

      if (Math.hypot(visitorObj.x - hostObj.x, visitorObj.y - hostObj.y) < 62) {
        sideVisit.phase = "playing";
        sideVisit.timer = 0;
        sideVisit.playDuration = rand(3.2, 4.1);
        sideVisit.meetX = hostObj.x;
        sideVisit.meetY = hostObj.y;
      }
    } else if (sideVisit.phase === "playing") {
      // Breve momento de juego en espiral en el lado del compañero
      sideVisit.timer += dt;
      const rad = W < 480 ? 28 : 42;
      const ang = sideVisit.timer * 2.45;

      const vx = sideVisit.meetX + Math.cos(ang) * rad;
      const vy = sideVisit.meetY + Math.sin(ang * 1.25) * (rad * 0.72);
      const hx = sideVisit.meetX + Math.cos(ang + Math.PI) * rad;
      const hy = sideVisit.meetY + Math.sin(ang * 1.25 + Math.PI) * (rad * 0.72);

      visitorObj.steerToward(vx, vy, dt, 1.3, 4.8, false);
      hostObj.steerToward(hx, hy, dt, 1.22, 4.8, false);

      if (Math.random() < dt * 18) {
        spawnWisp(
          sideVisit.meetX + rand(-24, 24),
          sideVisit.meetY + rand(-20, 20),
          rand(-14, 14),
          rand(-16, 12),
          Math.random() < 0.5 ? "otter" : "phoenix",
          rand(1.3, 2.4),
          0.75
        );
      }

      if (sideVisit.timer >= sideVisit.playDuration) {
        sideVisit.phase = "returning";
        const backHome = pickSideLanePoint(visitorHomeSide);
        visitorObj.tx = backHome.x;
        visitorObj.ty = backHome.y;
        const hostNext = pickSideLanePoint(hostSide);
        hostObj.tx = hostNext.x;
        hostObj.ty = hostNext.y;
      }
    } else if (sideVisit.phase === "returning") {
      // El visitante regresa rápido por debajo del contenido a su lado y cede el turno
      const returnSpeed = Math.max(2.8, W / 205);
      visitorObj.steerToward(visitorObj.tx, visitorObj.ty, dt, returnSpeed, 6.2, false);
      if (Math.hypot(hostObj.tx - hostObj.x, hostObj.ty - hostObj.y) < 32) {
        const nextHost = pickSideLanePoint(hostSide);
        hostObj.tx = nextHost.x;
        hostObj.ty = nextHost.y;
      }
      hostObj.steerToward(hostObj.tx, hostObj.ty, dt, 0.85, 2.5, false);

      if (Math.hypot(visitorObj.tx - visitorObj.x, visitorObj.ty - visitorObj.y) < 46) {
        sideVisit.phase = "patrol";
        sideVisit.visitor = sideVisit.visitor === "otter" ? "phoenix" : "otter";
        sideVisit.cooldown = rand(15, 22);
      }
    }

    otter.updateTrail(dt, true);
    phoenix.updateTail();

    if (Math.random() < dt * 10) {
      const oTail = otter.trail[Math.min(otter.trail.length - 1, 9)];
      spawnWisp(oTail.x, oTail.y, rand(-8, 8), rand(-8, 8), "otter", rand(1.1, 2.1), 0.7);
    }
    if (Math.random() < dt * 10) {
      const pTip = phoenix.tail[Math.min(phoenix.tail.length - 1, 7)];
      spawnWisp(pTip.x, pTip.y, rand(-8, 8), rand(-8, 8), "phoenix", rand(1.1, 2.1), 0.7);
    }
  }

  /* ------------------------------------------------------------------------
     EFECTOS AUXILIARES: ONDAS DE AGUA, PLUMAS FLOTANTES Y PARTÍCULAS
     ------------------------------------------------------------------------ */
  function updateEffects(dt) {
    for (let i = wakes.length - 1; i >= 0; i--) {
      const wk = wakes[i];
      wk.age += dt;
      if (wk.age >= wk.duration) {
        wakes.splice(i, 1);
      }
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.age += dt;
      if (r.age >= r.duration) {
        ripples.splice(i, 1);
        continue;
      }
      const p = r.age / r.duration;
      r.rx = 8 + (r.maxRx - 8) * (1 - Math.pow(1 - p, 2.2));
      r.alpha = (1 - p) * 0.72;
    }

    for (let i = feathers.length - 1; i >= 0; i--) {
      const f = feathers[i];
      f.age += dt;
      if (f.age >= f.duration) {
        feathers.splice(i, 1);
        continue;
      }
      f.swayPhase += dt * f.swaySpeed;
      f.x += (f.vx + Math.sin(f.swayPhase) * 18) * dt;
      f.y += f.vy * dt;
      f.rot = Math.sin(f.swayPhase) * 0.45;
      if (Math.random() < dt * 6) {
        spawnWisp(f.x, f.y, rand(-6, 6), rand(-8, 4), "phoenix", rand(1.1, 1.9), 0.55);
      }
    }

    for (let i = wisps.length - 1; i >= 0; i--) {
      const w = wisps[i];
      w.life -= dt;
      if (w.life <= 0) {
        wisps.splice(i, 1);
        continue;
      }
      w.x += w.vx * dt;
      w.y += w.vy * dt;
      w.vx *= w.drag;
      w.vy *= w.drag;
    }
  }

  function drawEffects(c) {
    c.save();
    c.globalCompositeOperation = "lighter";

    // Pequeñas ondas de agua en V que se abren suavemente al paso de la nutria
    for (const wk of wakes) {
      const p = wk.age / wk.duration;
      const ease = 1 - Math.pow(1 - p, 2);
      const alpha = (1 - p) * 0.44;
      const spread = (9 + ease * 20) * wk.scale;
      const back = (5 + ease * 15) * wk.scale;

      c.save();
      c.translate(wk.x, wk.y);
      c.rotate(wk.angle);

      // Dos arcos laterales tipo estela de agua
      c.strokeStyle = `rgba(176, 230, 255, ${alpha.toFixed(3)})`;
      c.lineWidth = (1.35 - p * 0.6) * wk.scale;
      c.lineCap = "round";
      [-1, 1].forEach((side) => {
        c.beginPath();
        c.moveTo(2 * wk.scale, side * (4 + ease * 5) * wk.scale);
        c.quadraticCurveTo(
          -back * 0.45,
          side * (spread * 0.72),
          -back,
          side * spread
        );
        c.stroke();
      });

      // Sutil onda ovalada central desvaneciéndose
      c.strokeStyle = `rgba(198, 238, 255, ${(alpha * 0.52).toFixed(3)})`;
      c.lineWidth = 0.85 * wk.scale;
      c.beginPath();
      c.ellipse(-back * 0.35, 0, (4 + ease * 11) * wk.scale, (6 + ease * 14) * wk.scale, 0, 0, Math.PI * 2);
      c.stroke();

      c.restore();
    }

    for (const r of ripples) {
      for (let ring = 0; ring < 2; ring++) {
        const rx = Math.max(2, r.rx - ring * 11);
        const ry = rx * 0.34;
        const a = r.alpha * (ring === 0 ? 1 : 0.55);
        c.strokeStyle = `rgba(182, 232, 255, ${a.toFixed(3)})`;
        c.lineWidth = ring === 0 ? 1.6 : 1.0;
        c.beginPath();
        c.ellipse(r.x, r.y, rx, ry, 0, 0, Math.PI * 2);
        c.stroke();
      }
    }

    for (const f of feathers) {
      const p = f.age / f.duration;
      const alpha = (p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85) * 0.88;
      c.save();
      c.translate(f.x, f.y);
      c.rotate(f.rot);

      const glow = c.createRadialGradient(0, 0, 0, 0, 0, f.size * 1.2);
      glow.addColorStop(0, `rgba(255, 235, 165, ${(alpha * 0.55).toFixed(3)})`);
      glow.addColorStop(1, "rgba(235, 152, 48, 0)");
      c.fillStyle = glow;
      c.beginPath();
      c.arc(0, 0, f.size * 1.2, 0, Math.PI * 2);
      c.fill();

      c.beginPath();
      c.moveTo(-f.size * 0.65, 0);
      c.quadraticCurveTo(0, -f.size * 0.38, f.size * 0.65, 0);
      c.quadraticCurveTo(0, f.size * 0.38, -f.size * 0.65, 0);
      c.fillStyle = `rgba(255, 224, 132, ${(alpha * 0.8).toFixed(3)})`;
      c.fill();

      c.strokeStyle = `rgba(255, 249, 222, ${(alpha * 0.9).toFixed(3)})`;
      c.lineWidth = 1.0;
      c.beginPath();
      c.moveTo(-f.size * 0.78, 0);
      c.lineTo(f.size * 0.62, 0);
      c.stroke();
      c.restore();
    }

    for (const w of wisps) {
      const a = clamp(w.life / w.maxLife, 0, 1);
      const r = w.size * (0.4 + 0.6 * a);
      let fill = `rgba(235, 245, 255, ${(a * 0.85).toFixed(3)})`;
      if (w.palette === "otter") {
        fill = `rgba(182, 232, 255, ${(a * 0.82).toFixed(3)})`;
      } else if (w.palette === "phoenix") {
        fill = `rgba(255, 206, 108, ${(a * 0.86).toFixed(3)})`;
      }
      c.fillStyle = fill;
      c.beginPath();
      c.arc(w.x, w.y, r, 0, Math.PI * 2);
      c.fill();
    }

    if (convergence.flash > 0.01) {
      const cx = W * 0.5;
      const cy = H * 0.48;
      const rad = 110 * (1.2 - convergence.flash * 0.3);
      const g = c.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, `rgba(255, 252, 240, ${(convergence.flash * 0.75).toFixed(3)})`);
      g.addColorStop(0.45, `rgba(218, 226, 255, ${(convergence.flash * 0.36).toFixed(3)})`);
      g.addColorStop(0.75, `rgba(246, 198, 96, ${(convergence.flash * 0.22).toFixed(3)})`);
      g.addColorStop(1, "rgba(212, 175, 55, 0)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(cx, cy, rad, 0, Math.PI * 2);
      c.fill();
    }

    c.restore();
  }

  /* ------------------------------------------------------------------------
     CONVERGENCIA AL CENTRO Y EVAPORACIÓN AL PULSAR "INICIAR"
     ------------------------------------------------------------------------ */
  function updateConvergence(dt) {
    convergence.t += dt;
    convergence.flash = Math.max(0, convergence.flash - dt * 1.45);

    const cx = W * 0.5;
    const cy = H * 0.48;

    if (!convergence.evaporated) {
      const p = clamp(convergence.t / convergence.duration, 0, 1);
      const radius = (1 - Math.pow(p, 1.35)) * Math.min(W, H) * 0.4;
      const baseAngle = p * Math.PI * 1.85;

      const ox = cx + Math.cos(baseAngle + Math.PI * 0.85) * radius;
      const oy = cy + Math.sin(baseAngle + Math.PI * 0.85) * radius * 0.78;
      otter.vx = (ox - otter.x) / dt;
      otter.vy = (oy - otter.y) / dt;
      otter.angle = Math.atan2(otter.vy, otter.vx);
      otter.x = ox;
      otter.y = oy;
      otter.alpha = clamp(p < 0.2 ? p / 0.2 : 0.95, 0, 0.95);
      otter.swimPhase += dt * 3.8;
      otter.updateTrail(dt, true);

      const fx = cx + Math.cos(baseAngle - Math.PI * 0.15) * radius;
      const fy = cy + Math.sin(baseAngle - Math.PI * 0.15) * radius * 0.78;
      phoenix.angle = Math.atan2(fy - phoenix.y, fx - phoenix.x);
      phoenix.x = fx;
      phoenix.y = fy;
      phoenix.alpha = clamp(p < 0.2 ? p / 0.2 : 0.95, 0, 0.95);
      phoenix.scaleFactor = 1;
      phoenix.wingPhase += dt * 7.5;
      phoenix.updateTail();

      if (Math.random() < dt * 45) {
        spawnWisp(otter.x, otter.y, rand(-18, 18), rand(-18, 18), "otter", rand(1.6, 2.8), 0.7);
        spawnWisp(phoenix.x, phoenix.y, rand(-18, 18), rand(-18, 18), "phoenix", rand(1.6, 2.8), 0.7);
      }

      if (p >= 1) {
        convergence.evaporated = true;
        convergence.flash = 1.0;
        otter.alpha = 0;
        phoenix.alpha = 0;

        for (let i = 0; i < 86; i++) {
          const ang = (Math.PI * 2 * i) / 86 + rand(-0.08, 0.08);
          const spd = rand(28, 145);
          const pal = i % 3 === 0 ? "blend" : i % 2 === 0 ? "otter" : "phoenix";
          spawnWisp(
            cx + rand(-8, 8),
            cy + rand(-8, 8),
            Math.cos(ang) * spd,
            Math.sin(ang) * spd,
            pal,
            rand(1.8, 3.8),
            rand(0.85, 1.55)
          );
        }
      }
    } else {
      if (!convergence.doneCalled && convergence.t >= convergence.duration + 0.52) {
        convergence.doneCalled = true;
        if (convergence.onComplete) convergence.onComplete();
      }
      if (convergence.t >= convergence.duration + 1.8 && wisps.length === 0) {
        setIdle();
      }
    }
  }

  /* ------------------------------------------------------------------------
     BUCLE PRINCIPAL
     ------------------------------------------------------------------------ */
  function tick(now) {
    if (mode === "idle") {
      rafId = null;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    ctx.clearRect(0, 0, W, H);

    if (mode === "countdown") {
      if (playEvent.active) {
        playEvent.timer += dt;
        if (playEvent.timer >= playEvent.duration) {
          playEvent.active = false;
          playEvent.cooldown = rand(12, 18);
          const p1 = pickCountdownPoint(true);
          const p2 = pickCountdownPoint(true);
          otter.tx = p1.x;
          otter.ty = p1.y;
          phoenix.tx = p2.x;
          phoenix.ty = p2.y;
        }
      } else {
        playEvent.cooldown -= dt;
        if (
          playEvent.cooldown <= 0 &&
          otter.state === "roaming" &&
          phoenix.state === "roaming"
        ) {
          const spot = pickCountdownPoint(true);
          playEvent.active = true;
          playEvent.timer = 0;
          playEvent.duration = rand(3.6, 4.6);
          playEvent.cx = spot.x;
          playEvent.cy = spot.y;
        }
      }

      otter.updateCountdown(dt);
      phoenix.updateCountdown(dt);
      updateEffects(dt);

      drawEffects(ctx);
      otter.draw(ctx);
      phoenix.draw(ctx);
    } else if (mode === "awaiting_start") {
      playEvent.active = false;
      otter.updateAwaiting(dt);
      phoenix.updateAwaiting(dt);
      updateEffects(dt);

      drawEffects(ctx);
      otter.draw(ctx);
      phoenix.draw(ctx);

      if (
        otter.state === "hidden" &&
        phoenix.state === "hidden" &&
        wisps.length === 0 &&
        ripples.length === 0 &&
        wakes.length === 0 &&
        feathers.length === 0
      ) {
        ctx.clearRect(0, 0, W, H);
        rafId = null;
        return;
      }
    } else if (mode === "converging") {
      updateConvergence(dt);
      updateEffects(dt);

      drawEffects(ctx);
      if (!convergence.evaporated) {
        otter.draw(ctx);
        phoenix.draw(ctx);
      }
    } else if (mode === "content_sides") {
      updateContentSides(dt);
      updateEffects(dt);

      drawEffects(ctx);
      otter.draw(ctx);
      phoenix.draw(ctx);
    }

    rafId = requestAnimationFrame(tick);
  }

  function ensureRunning() {
    if (!rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    updateCardRect();
  }

  function startCountdownRoaming() {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIdle();
      return;
    }

    mode = "countdown";
    updateCardRect();

    const below = getBelowBounds();
    const startOtter = {
      x: clamp(W * 0.28, below.xMin, below.xMax),
      y: rand(below.yMin + 10, below.yMax - 10),
    };
    const startPhoenix = {
      x: clamp(W * 0.72, below.xMin, below.xMax),
      y: rand(below.yMin + 10, below.yMax - 10),
    };

    otter.reset(startOtter, pickCountdownPoint(true));
    phoenix.reset(startPhoenix, pickCountdownPoint(true));
    ensureRunning();
  }

  function startContentSidesRoaming() {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIdle();
      return;
    }

    mode = "content_sides";
    ripples.length = 0;
    wakes.length = 0;
    feathers.length = 0;

    const leftStart = pickSideLanePoint("left");
    const rightStart = pickSideLanePoint("right");
    otter.reset(leftStart, pickSideLanePoint("left"));
    phoenix.reset(rightStart, pickSideLanePoint("right"));

    sideVisit.phase = "patrol";
    sideVisit.visitor = Math.random() < 0.5 ? "otter" : "phoenix";
    sideVisit.cooldown = rand(12, 18);

    ensureRunning();
  }

  function setMidnightAwaitingStart() {
    if (mode === "idle") return;
    mode = "awaiting_start";
    playEvent.active = false;
    ensureRunning();
  }

  function playStartConvergence(onComplete) {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIdle();
      if (onComplete) onComplete();
      return;
    }

    mode = "converging";
    convergence.t = 0;
    convergence.evaporated = false;
    convergence.doneCalled = false;
    convergence.onComplete = onComplete;
    convergence.flash = 0;

    const startOx = W * 0.14;
    const startOy = H * 0.68;
    otter.x = startOx;
    otter.y = startOy;
    otter.vx = 40;
    otter.vy = -20;
    otter.alpha = 0;
    otter.trail = Array.from({ length: 16 }, () => ({ x: startOx, y: startOy }));

    const startFx = W * 0.86;
    const startFy = H * 0.3;
    phoenix.x = startFx;
    phoenix.y = startFy;
    phoenix.alpha = 0;
    phoenix.tail = Array.from({ length: 14 }, () => ({ x: startFx, y: startFy }));

    ensureRunning();
  }

  function setIdle() {
    mode = "idle";
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    wisps.length = 0;
    ripples.length = 0;
    wakes.length = 0;
    feathers.length = 0;
    if (ctx) ctx.clearRect(0, 0, W, H);
  }

  function init() {
    canvas = document.getElementById("patronus-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    if (!ctx) return;

    window.addEventListener("resize", resize);
    resize();
  }

  return {
    init,
    startCountdownRoaming,
    startContentSidesRoaming,
    setMidnightAwaitingStart,
    playStartConvergence,
    setIdle,
  };
})();

/* ==========================================================================
   ACTIVACIÓN TRAS ENCENDER EL TOCADISCOS EN EL CENTRO
   ========================================================================== */
function revealExperienceAfterIntro() {
  const pageWrap = document.getElementById("page-wrap");

  // Espera a que el tocadiscos avance hacia la esquina superior izquierda
  setTimeout(() => {
    document.body.classList.remove("is-intro");
    pageWrap.classList.remove("is-hidden-for-intro");

    if (initialViewMode === "content") {
      showContentExperienceDirect();
    } else if (initialViewMode === "oath") {
      showOathScreen();
    } else if (initialViewMode === "pin") {
      goToPin(true);
    } else if (initialViewMode === "ready") {
      setBodyCountdownState(true);
      enterMidnightReadyState();
    } else {
      setBodyCountdownState(true);
      if (TARGET_DATE - Date.now() <= 0) {
        enterMidnightReadyState();
      } else {
        updateCountdown();
        countdownInterval = setInterval(updateCountdown, 1000);
        requestAnimationFrame(() => PatronusEngine.startCountdownRoaming());
      }
    }
  }, 540);
}

/* ==========================================================================
   INICIALIZACIÓN GENERAL
   ========================================================================== */
function initApp() {
  initMagicCanvas();
  PatronusEngine.init();
  initMarauderControls();
  initEnvelopeAndLetter();
  initMemoryGallery();
  initFrogCard();

  // Parámetros opcionales de vista previa:
  // ?preview=ready   -> simula llegada a 00:00 (botón Iniciar visible + transición Patronus)
  // ?preview=pin     -> abre directo el teclado numérico (clave 0911 -> botón Juramento)
  // ?preview=oath    -> abre directo el botón "Juro solemnemente..."
  // ?preview=content -> abre directo el contenido desplegado (pista 2 activa)
  const params = new URLSearchParams(window.location.search);
  const preview = params.get("preview");

  if (preview === "content") {
    initialViewMode = "content";
    AudioManager.setInitialTrack("content");
  } else if (preview === "oath") {
    initialViewMode = "oath";
    AudioManager.setInitialTrack("content");
  } else if (preview === "pin") {
    initialViewMode = "pin";
    AudioManager.setInitialTrack("countdown");
  } else if (preview === "ready") {
    initialViewMode = "ready";
    AudioManager.setInitialTrack("countdown");
  } else {
    initialViewMode = "countdown";
    AudioManager.setInitialTrack("countdown");
    updateCountdown();
  }

  // El tocadiscos inicia como único icono en el centro; al tocarlo suena la música,
  // se desliza a su esquina y revela el resto de la página.
  AudioManager.init(revealExperienceAfterIntro);
}

// Exponer funciones para los onclick del HTML
window.goToPin = goToPin;
window.pressKey = pressKey;
window.clearPin = clearPin;
window.checkPin = checkPin;

document.addEventListener("DOMContentLoaded", initApp);
