/* ==========================================================================
   Magda · 27 — Free-Flow UI, Web Audio SFX, Mic Blow-Out, & Keyboard Lift
   ========================================================================== */

const WISHES_STORAGE_KEY = "magda27_wishes";

/* ==========================================================================
   Synthesized Web Audio SFX (Zero External Audio Files)
   ========================================================================== */
const sfx = (() => {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, startOffset, duration, gainPeak = 0.08, type = "sine") {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + startOffset;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    getContext: () => ensureContext(),
    peekContext: () => ctx,
    isEnabled: () => enabled,
    setEnabled: (val) => {
      enabled = Boolean(val);
    },
    puff: () => {
      const audio = ensureContext();
      if (!audio) return;
      const len = Math.floor(audio.sampleRate * 0.14);
      const buf = audio.createBuffer(1, len, audio.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = audio.createBufferSource();
      src.buffer = buf;
      const filter = audio.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 650;
      const gain = audio.createGain();
      gain.gain.setValueAtTime(0.09, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.14);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      src.start();
    },
    sparkle: () => {
      [659.25, 830.61, 987.77].forEach((f, i) => playTone(f, i * 0.055, 0.28, 0.055));
    },
    paper: () => {
      [523.25, 783.99].forEach((f, i) => playTone(f, i * 0.06, 0.26, 0.05, "triangle"));
    },
    celebrate: () => {
      [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, i) =>
        playTone(f, i * 0.075, 0.42, 0.065)
      );
    }
  };
})();

/* ==========================================================================
   Looping Music-Box "Happy Birthday to You" in F Major (3/4 Waltz)
   ========================================================================== */
const bgMusic = (() => {
  const BEAT_SEC = 60 / 108;
  const LOOKAHEAD_SEC = 0.22;
  const TICK_MS = 80;
  const LOOP_PAUSE_BEATS = 2;

  const NOTE = {
    E3: 164.81,
    F3: 174.61,
    G3: 196.0,
    A3: 220.0,
    Bb3: 233.08,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
    A5: 880.0,
    Bb5: 932.33,
    C6: 1046.5
  };

  // [beatOffset, freq, durationBeats, isMelody, chordNotes]
  const SCORE = [
    // Pickup (beat 0..1)
    { beat: 0.0, freq: NOTE.C5, dur: 0.72, melody: true },
    { beat: 0.75, freq: NOTE.C5, dur: 0.25, melody: true },

    // Bar 1 — "birth-day to" (F major)
    { beat: 1.0, freq: NOTE.D5, dur: 0.95, melody: true, chord: [NOTE.F3, NOTE.A3, NOTE.C4] },
    { beat: 2.0, freq: NOTE.C5, dur: 0.95, melody: true },
    { beat: 3.0, freq: NOTE.F5, dur: 0.95, melody: true },

    // Bar 2 — "you, Hap-py" (C7)
    { beat: 4.0, freq: NOTE.E5, dur: 1.85, melody: true, chord: [NOTE.E3, NOTE.Bb3, NOTE.C4] },
    { beat: 6.0, freq: NOTE.C5, dur: 0.72, melody: true },
    { beat: 6.75, freq: NOTE.C5, dur: 0.25, melody: true },

    // Bar 3 — "birth-day to" (C7)
    { beat: 7.0, freq: NOTE.D5, dur: 0.95, melody: true, chord: [NOTE.G3, NOTE.Bb3, NOTE.C4] },
    { beat: 8.0, freq: NOTE.C5, dur: 0.95, melody: true },
    { beat: 9.0, freq: NOTE.G5, dur: 0.95, melody: true },

    // Bar 4 — "you, Hap-py" (F major)
    { beat: 10.0, freq: NOTE.F5, dur: 1.85, melody: true, chord: [NOTE.F3, NOTE.A3, NOTE.C4] },
    { beat: 12.0, freq: NOTE.C5, dur: 0.72, melody: true },
    { beat: 12.75, freq: NOTE.C5, dur: 0.25, melody: true },

    // Bar 5 — "birth-day dear" (F major)
    { beat: 13.0, freq: NOTE.C6, dur: 0.95, melody: true, chord: [NOTE.F3, NOTE.A3, NOTE.C4] },
    { beat: 14.0, freq: NOTE.A5, dur: 0.95, melody: true },
    { beat: 15.0, freq: NOTE.F5, dur: 0.95, melody: true },

    // Bar 6 — "Mag-da, Hap-py" (Bb major)
    { beat: 16.0, freq: NOTE.E5, dur: 0.95, melody: true, chord: [NOTE.Bb3, NOTE.D4, NOTE.F4] },
    { beat: 17.0, freq: NOTE.D5, dur: 0.95, melody: true },
    { beat: 18.0, freq: NOTE.Bb5, dur: 0.72, melody: true },
    { beat: 18.75, freq: NOTE.Bb5, dur: 0.25, melody: true },

    // Bar 7 — "birth-day to" (F / C7)
    { beat: 19.0, freq: NOTE.A5, dur: 0.95, melody: true, chord: [NOTE.F3, NOTE.C4] },
    { beat: 20.0, freq: NOTE.F5, dur: 0.95, melody: true },
    { beat: 21.0, freq: NOTE.G5, dur: 0.95, melody: true, chord: [NOTE.G3, NOTE.Bb3, NOTE.E4] },

    // Bar 8 — "you" (F major hold + gentle pause before loop)
    { beat: 22.0, freq: NOTE.F5, dur: 2.2, melody: true, chord: [NOTE.F3, NOTE.A3, NOTE.C4] }
  ];

  const TOTAL_LOOP_BEATS = 24 + LOOP_PAUSE_BEATS;

  let timerId = null;
  let playing = false;
  let busNode = null;
  let filterNode = null;
  let loopStartTime = 0;
  let stepIndex = 0;

  function ensureBus(audio) {
    if (busNode && filterNode) return busNode;
    filterNode = audio.createBiquadFilter();
    filterNode.type = "lowpass";
    filterNode.frequency.value = 2400;
    filterNode.Q.value = 0.6;

    busNode = audio.createGain();
    busNode.gain.setValueAtTime(1, audio.currentTime);
    filterNode.connect(busNode);
    busNode.connect(audio.destination);
    return busNode;
  }

  function teardownBus(audio) {
    if (busNode) {
      try {
        if (audio) {
          busNode.gain.cancelScheduledValues(audio.currentTime);
          busNode.gain.setTargetAtTime(0.0001, audio.currentTime, 0.03);
        }
        const staleBus = busNode;
        const staleFilter = filterNode;
        setTimeout(() => {
          try {
            staleFilter?.disconnect();
            staleBus?.disconnect();
          } catch {
            // Ignore already-disconnected audio nodes
          }
        }, 120);
      } catch {
        // Ignore audio teardown edge cases
      }
    }
    busNode = null;
    filterNode = null;
  }

  function scheduleVoice(audio, freq, startTime, durationSec, peakGain, harmRatio) {
    if (!filterNode) return;
    const osc = audio.createOscillator();
    const oscHarm = audio.createOscillator();
    const harmGain = audio.createGain();
    const env = audio.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    oscHarm.type = "triangle";
    oscHarm.frequency.setValueAtTime(freq * 2, startTime);
    harmGain.gain.setValueAtTime(harmRatio, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
    env.gain.exponentialRampToValueAtTime(peakGain * 0.42, startTime + durationSec * 0.45);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(env);
    oscHarm.connect(harmGain);
    harmGain.connect(env);
    env.connect(filterNode);

    osc.start(startTime);
    oscHarm.start(startTime);
    osc.stop(startTime + durationSec + 0.04);
    oscHarm.stop(startTime + durationSec + 0.04);
  }

  function schedulerTick() {
    if (!playing || !sfx.isEnabled() || document.hidden) return;
    const audio = sfx.getContext();
    if (!audio || audio.state !== "running") return;

    ensureBus(audio);
    const horizon = audio.currentTime + LOOKAHEAD_SEC;

    while (true) {
      const item = SCORE[stepIndex];
      const eventTime = loopStartTime + item.beat * BEAT_SEC;
      if (eventTime > horizon) break;

      if (eventTime >= audio.currentTime - 0.04) {
        const safeTime = Math.max(eventTime, audio.currentTime + 0.008);
        scheduleVoice(audio, item.freq, safeTime, item.dur * BEAT_SEC, 0.045, 0.18);

        if (item.chord) {
          item.chord.forEach((chordFreq, idx) => {
            scheduleVoice(
              audio,
              chordFreq,
              safeTime + idx * 0.018,
              Math.max(item.dur, 2.2) * BEAT_SEC,
              0.02 / item.chord.length + 0.01,
              0.08
            );
          });
        }
      }

      stepIndex += 1;
      if (stepIndex >= SCORE.length) {
        stepIndex = 0;
        loopStartTime += TOTAL_LOOP_BEATS * BEAT_SEC;
      }
    }

    timerId = window.setTimeout(schedulerTick, TICK_MS);
  }

  function start() {
    if (!sfx.isEnabled() || document.hidden) return;
    const audio = sfx.getContext();
    if (!audio) return;

    if (audio.state === "suspended") {
      audio
        .resume()
        .then(() => {
          if (sfx.isEnabled() && !document.hidden && !playing) {
            start();
          }
        })
        .catch(() => {});
      return;
    }

    if (playing) return;
    playing = true;
    ensureBus(audio);
    loopStartTime = audio.currentTime + 0.06;
    stepIndex = 0;
    schedulerTick();
  }

  function stop() {
    playing = false;
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
    teardownBus(sfx.peekContext());
  }

  function init() {
    // Try eager start if browser permits Web Audio immediately
    start();

    // Unlock and start music on first user gesture (required on mobile Safari/Chrome)
    const unlockOnce = () => {
      if (sfx.isEnabled() && !document.hidden) {
        start();
      }
      window.removeEventListener("pointerdown", unlockOnce, true);
      window.removeEventListener("keydown", unlockOnce, true);
    };
    window.addEventListener("pointerdown", unlockOnce, true);
    window.addEventListener("keydown", unlockOnce, true);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stop();
      } else if (sfx.isEnabled()) {
        start();
      }
    });
  }

  return { start, stop, init, isPlaying: () => playing };
})();

/* ==========================================================================
   Confetti Burst Helper
   ========================================================================== */
function launchConfetti(pieceCount = 75) {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ["#3B82F6", "#93C5FD", "#F5C054", "#FFFFFF", "#1D4ED8"];
  const pieces = Array.from({ length: pieceCount }, () => ({
    x: window.innerWidth * (0.2 + Math.random() * 0.6),
    y: window.innerHeight * 0.32,
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 10 - 3,
    size: 6 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    let alive = false;

    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += p.vRot;
      if (p.y < window.innerHeight + 30) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    });

    frame += 1;
    if (alive && frame < 140) {
      window.requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  window.requestAnimationFrame(tick);
}

/* ==========================================================================
   Bubble & Candle Status Bridges
   ========================================================================== */
function showBubble(text) {
  const bubble = document.getElementById("magda-bubble");
  if (!bubble || !text) return;
  bubble.textContent = text;
  bubble.hidden = false;
}

function updateCandleStatus(litCount, totalCount = 27) {
  const statusEl = document.getElementById("scene-status");
  const submitBtn = document.getElementById("wish-submit-btn");
  const relightBtn = document.getElementById("relight-btn");
  const isPhone = window.innerWidth <= 640;

  if (statusEl) {
    if (isPhone) {
      statusEl.textContent =
        litCount === 0
          ? "All 27 out · Send wish or tap letter/jar"
          : `${litCount}/${totalCount} lit · Tap letter, jar, or flames`;
    } else {
      statusEl.textContent =
        litCount === 0
          ? "All 27 candles out · Send a wish, relight, or tap the 3D letter & jar"
          : `${litCount} / ${totalCount} candles lit · Drag to orbit 360° · Tap the 3D letter, wish jar, us, or any flame`;
    }
  }

  if (relightBtn) {
    relightBtn.classList.toggle("is-highlighted", litCount === 0);
  }

  if (submitBtn) {
    if (isPhone) {
      submitBtn.textContent = litCount === 0 ? "Send Wish" : "Blow Out";
    } else {
      submitBtn.textContent =
        litCount === 0 ? "Send Sky Wish" : "Make a Wish & Blow Out";
    }
  }
}

/* ==========================================================================
   1. Countdown Pill
   ========================================================================== */
function initCountdown() {
  const statusEl = document.getElementById("birthday-status");
  if (!statusEl) return;

  const targetDate = new Date(2026, 11, 7, 0, 0, 0);
  const pad = (n) => String(n).padStart(2, "0");

  function update() {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) {
      statusEl.textContent = "Happy 27th Birthday, Magda!";
      return false;
    }
    const sec = Math.floor(diff / 1000);
    const d = Math.floor(sec / 86400);
    const h = Math.floor((sec % 86400) / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    statusEl.textContent =
      d > 0 ? `${d}d ${pad(h)}h ${pad(m)}m until 27` : `${pad(h)}h ${pad(m)}m ${pad(s)}s until 27`;
    return true;
  }

  if (update()) {
    const timer = window.setInterval(() => {
      if (!update()) window.clearInterval(timer);
    }, 1000);
  }
}

/* ==========================================================================
   2. Wishes Input, Storage & 3D Star Jar Sync
   ========================================================================== */
let wishes = [];

function loadWishes() {
  try {
    const raw = window.localStorage.getItem(WISHES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) wishes = parsed;
    }
  } catch (_err) {
    wishes = [];
  }
}

function saveWishes() {
  try {
    window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
  } catch (_err) {
    // Storage unavailable
  }
}

function syncWishesEverywhere() {
  const list = document.getElementById("wishes-list");
  const empty = document.getElementById("wishes-empty");
  const clearBtn = document.getElementById("clear-wishes-btn");

  if (list && empty && clearBtn) {
    list.innerHTML = "";
    const hasItems = wishes.length > 0;
    empty.hidden = hasItems;
    clearBtn.hidden = !hasItems;

    wishes.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "wish-item";

      const meta = document.createElement("span");
      meta.className = "wish-item-meta";
      meta.textContent = `Star #${idx + 1} · ${item.time}`;

      const text = document.createElement("div");
      text.className = "wish-item-text";
      text.textContent = item.text;

      li.append(meta, text);
      list.appendChild(li);
    });
  }

  if (window.MAGDA_WORLD && typeof window.MAGDA_WORLD.syncWishCount === "function") {
    window.MAGDA_WORLD.syncWishCount(wishes.length);
  }
}

function initWishes() {
  loadWishes();

  const form = document.getElementById("wish-form");
  const input = document.getElementById("wish-input");
  const clearBtn = document.getElementById("clear-wishes-btn");

  if (form && input) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const rawText = input.value.trim();
      const wishText =
        rawText || "Psalm 20:4 — Gratitude, peace, and joy in Christ for year 27!";

      const timeStr = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      });
      wishes.push({ text: wishText, time: timeStr });
      saveWishes();
      syncWishesEverywhere();
      input.value = "";
      input.blur();

      if (window.MAGDA_WORLD && typeof window.MAGDA_WORLD.celebrateWish === "function") {
        window.MAGDA_WORLD.celebrateWish(wishText);
      } else {
        showBubble(`Wish sent skyward: “${wishText}” — Psalm 20:4!`);
        sfx.celebrate();
        launchConfetti(75);
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      wishes = [];
      saveWishes();
      syncWishesEverywhere();
    });
  }

  syncWishesEverywhere();
}

/* ==========================================================================
   3. Microphone Blow-Out Detection
   ========================================================================== */
function initMicBlow() {
  const micBtn = document.getElementById("mic-blow-btn");
  if (!micBtn) return;

  let stream = null;
  let audioCtx = null;
  let rafId = 0;
  let listening = false;
  let blowFrames = 0;

  function stopMic() {
    listening = false;
    blowFrames = 0;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    micBtn.classList.remove("is-listening");
    micBtn.setAttribute("aria-pressed", "false");
  }

  async function startMic() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showBubble("Mic unavailable here — tap Blow Out or tap any flame!");
      return;
    }

    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        stopMic();
        showBubble("Mic unavailable — tap Blow Out or tap any flame!");
        return;
      }

      audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const bins = new Uint8Array(analyser.frequencyBinCount);
      listening = true;
      blowFrames = 0;
      micBtn.classList.add("is-listening");
      micBtn.setAttribute("aria-pressed", "true");
      showBubble("Listening! Blow gently toward your mic to blow out the candles!");

      function checkBreath() {
        if (!listening) return;
        analyser.getByteFrequencyData(bins);
        let sum = 0;
        for (let i = 2; i < 28; i += 1) {
          sum += bins[i];
        }
        const avg = sum / 26;
        if (avg > 52) {
          blowFrames += 1;
        } else {
          blowFrames = Math.max(0, blowFrames - 1);
        }

        if (blowFrames >= 6) {
          stopMic();
          if (window.MAGDA_WORLD) {
            window.MAGDA_WORLD.blowOutAll(() => {
              sfx.celebrate();
              launchConfetti(90);
              showBubble("You blew out all 27 candles! Make a wish!");
            });
          }
          return;
        }
        rafId = window.requestAnimationFrame(checkBreath);
      }

      rafId = window.requestAnimationFrame(checkBreath);
    } catch (_err) {
      stopMic();
      showBubble("Mic permission declined — tap Blow Out or tap any flame!");
    }
  }

  micBtn.addEventListener("click", () => {
    if (listening) {
      stopMic();
    } else {
      startMic();
    }
  });

  window.addEventListener("pagehide", stopMic);
}

/* ==========================================================================
   4. iOS / Android Virtual Keyboard Dock Lift
   ========================================================================== */
function initKeyboardLift() {
  const dock = document.querySelector(".bottom-dock");
  const vv = window.visualViewport;
  if (!dock || !vv) return;

  function adjustDock() {
    const kbOffset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    dock.style.transform =
      kbOffset > 20
        ? `translateX(-50%) translateY(-${Math.round(kbOffset)}px)`
        : "translateX(-50%)";
  }

  vv.addEventListener("resize", adjustDock);
  vv.addEventListener("scroll", adjustDock);
}

/* ==========================================================================
   5. Dock Micro Controls & Modals (Opened by 3D Letter & 3D Jar)
   ========================================================================== */
let activeModal = null;

function openModalById(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  if (activeModal && activeModal !== modal) {
    activeModal.hidden = true;
  }
  activeModal = modal;
  modal.hidden = false;
  const closeBtn = modal.querySelector("[data-close-modal]");
  if (closeBtn) closeBtn.focus();
}

function closeActiveModal() {
  if (!activeModal) return;
  activeModal.hidden = true;
  activeModal = null;
  if (window.MAGDA_WORLD && typeof window.MAGDA_WORLD.onModalClosed === "function") {
    window.MAGDA_WORLD.onModalClosed();
  }
}

function initDockAndModals() {
  const relightBtn = document.getElementById("relight-btn");
  const waveBtn = document.getElementById("wave-magda-btn");
  const spinBtn = document.getElementById("spin-scene-btn");
  const soundBtn = document.getElementById("sound-btn");

  if (relightBtn) {
    relightBtn.addEventListener("click", () => {
      if (window.MAGDA_WORLD) window.MAGDA_WORLD.relightAll();
    });
  }
  if (waveBtn) {
    waveBtn.addEventListener("click", () => {
      if (window.MAGDA_WORLD) {
        if (typeof window.MAGDA_WORLD.waveBoth === "function") {
          window.MAGDA_WORLD.waveBoth();
        } else {
          window.MAGDA_WORLD.waveMagda();
        }
      }
    });
  }
  if (spinBtn) {
    spinBtn.addEventListener("click", () => {
      if (window.MAGDA_WORLD) window.MAGDA_WORLD.spinScene();
    });
  }

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      const next = !sfx.isEnabled();
      sfx.setEnabled(next);
      soundBtn.setAttribute("aria-pressed", String(next));
      soundBtn.classList.toggle("is-muted", !next);
      if (next) {
        bgMusic.start();
        sfx.sparkle();
      } else {
        bgMusic.stop();
      }
    });
  }

  document.querySelectorAll("[data-open-fallback]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-open-fallback");
      if (targetId) openModalById(targetId);
    });
  });

  ["note-modal", "wishes-modal"].forEach((modalId) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeActiveModal();
    });
    modal.querySelectorAll("[data-close-modal]").forEach((closeBtn) => {
      closeBtn.addEventListener("click", closeActiveModal);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeModal) {
      closeActiveModal();
    }
  });
}

window.BIRTHDAY_UI = {
  sfx,
  bgMusic,
  launchConfetti,
  showBubble,
  updateCandleStatus,
  openNoteModal: () => openModalById("note-modal"),
  openWishesModal: () => openModalById("wishes-modal"),
  getWishCount: () => wishes.length
};

document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  initWishes();
  initMicBlow();
  initKeyboardLift();
  initDockAndModals();
  bgMusic.init();
});
