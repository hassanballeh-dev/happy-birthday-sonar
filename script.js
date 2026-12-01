(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const DAY = 86400000;
  const photos = (typeof PHOTOS !== "undefined" ? PHOTOS : []);

  // ------------------------------------------------------------ storage
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch {} },
  };

  // ------------------------------------------------------------ confetti
  const fx = $("#fx");
  const ctx = fx.getContext("2d");
  let parts = [];
  let raf = null;
  function resize() { fx.width = innerWidth * devicePixelRatio; fx.height = innerHeight * devicePixelRatio; }
  addEventListener("resize", resize); resize();
  const colors = ["#d9668a", "#f7c5d3", "#c9a36b", "#ffffff", "#ef9db5", "#a8395f"];
  function confetti(n = 160) {
    const W = fx.width, H = fx.height;
    for (let i = 0; i < n; i++) {
      parts.push({
        x: W / 2 + (Math.random() - .5) * W * .3, y: H * .55,
        vx: (Math.random() - .5) * 22 * devicePixelRatio, vy: (-Math.random() * 22 - 8) * devicePixelRatio,
        s: (6 + Math.random() * 8) * devicePixelRatio, r: Math.random() * 6, vr: (Math.random() - .5) * .3,
        c: colors[(Math.random() * colors.length) | 0], heart: Math.random() < .35, life: 0,
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function heartPath(s) {
    ctx.beginPath();
    ctx.moveTo(0, s * .3);
    ctx.bezierCurveTo(0, 0, -s * .5, 0, -s * .5, s * .3);
    ctx.bezierCurveTo(-s * .5, s * .6, 0, s * .8, 0, s);
    ctx.bezierCurveTo(0, s * .8, s * .5, s * .6, s * .5, s * .3);
    ctx.bezierCurveTo(s * .5, 0, 0, 0, 0, s * .3);
    ctx.fill();
  }
  function tick() {
    ctx.clearRect(0, 0, fx.width, fx.height);
    parts = parts.filter(p => p.y < fx.height + 50 && p.life < 400);
    for (const p of parts) {
      p.life++; p.vy += .45 * devicePixelRatio; p.vx *= .985; p.vy *= .985;
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      if (p.heart) heartPath(p.s * 1.4); else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    }
    raf = parts.length ? requestAnimationFrame(tick) : null;
    if (!raf) ctx.clearRect(0, 0, fx.width, fx.height);
  }

  // ------------------------------------------------------- floating hearts
  const heartsBox = $("#hearts");
  const heartChars = ["💗", "🤍", "🌸", "💕", "❤️"];
  function spawnHeart() {
    if (document.hidden) return;
    const h = el("span", "float-heart", heartChars[(Math.random() * heartChars.length) | 0]);
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 12 + Math.random() * 18 + "px";
    h.style.animationDuration = 9 + Math.random() * 8 + "s";
    heartsBox.appendChild(h);
    setTimeout(() => h.remove(), 18000);
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(spawnHeart, 1100);

  // ------------------------------------------------------------- gate
  const toDigits = s => s.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
                         .replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
  const norm = s => toDigits(String(s)).toLowerCase().replace(/[^a-z0-9؀-ۿ]/g, "");

  function unlock(celebrate) {
    $("#gate").hidden = true;
    $("#site").hidden = false;
    store.set("unlocked", "1");
    buildSite();
    scrollTo(0, 0);
    if (celebrate) { confetti(220); setTimeout(() => confetti(120), 700); }
  }

  $("#gate-form").addEventListener("submit", e => {
    e.preventDefault();
    const inp = $("#gate-input");
    if (norm(inp.value) === norm(SITE.password)) {
      $("#gate-msg").textContent = "💗";
      unlock(true);
      startMusic();
    } else {
      const card = $(".gate-card");
      card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
      $("#gate-msg").innerHTML = "Not quite, try again 💭 · <span class='ar'>حاولي مرة أخرى</span>";
      inp.select();
    }
  });
  $("#hint-btn").addEventListener("click", () => {
    const h = $("#hint");
    h.innerHTML = `${SITE.passwordHint.en}<br><span class="ar" dir="rtl">${SITE.passwordHint.ar}</span>`;
    h.hidden = false;
  });

  // ------------------------------------------------------------- music
  const audio = $("#song");
  const musicBtn = $("#music-btn");
  if (SITE.song) {
    audio.src = SITE.song;
    musicBtn.hidden = false;
    musicBtn.addEventListener("click", () => {
      if (audio.paused) startMusic(); else { audio.pause(); musicBtn.classList.remove("playing"); }
    });
  }
  function startMusic() {
    if (!SITE.song) return;
    audio.play().then(() => musicBtn.classList.add("playing")).catch(() => {});
  }

  // ------------------------------------------------------------- helpers
  const parseDate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const daysSince = s => Math.floor((Date.now() - parseDate(s)) / DAY);
  const fmtDate = s => parseDate(s).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const fmtDateAr = s => parseDate(s).toLocaleDateString("ar", { day: "numeric", month: "long", year: "numeric" });
  function ago(s) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const d = Math.round((parseDate(s) - today) / DAY);
    if (d === 0) return "Today 🎉 · اليوم";
    if (d === 1) return "Tomorrow · غداً";
    if (d > 1) return `In ${d} days · بعد ${d} يوماً`;
    const n = -d, from = parseDate(s);
    if (n < 31) return `${n} days ago`;
    let months = (today.getFullYear() - from.getFullYear()) * 12 + today.getMonth() - from.getMonth();
    if (today.getDate() < from.getDate()) months--;
    const y = Math.floor(months / 12), mo = months % 12;
    const part = (v, w) => v ? `${v} ${w}${v > 1 ? "s" : ""}` : "";
    return [part(y, "year"), part(mo, "month")].filter(Boolean).join(", ") + " ago";
  }

  // ------------------------------------------------------------- build
  let built = false;
  function buildSite() {
    if (built) return; built = true;

    // hero
    $("#hero-img").src = SITE.heroPhoto;
    const countUp = (node, target) => {
      const t0 = performance.now(), dur = 1800;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur);
        node.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString("en");
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    countUp($("#days-together"), daysSince(SITE.firstMessage));
    countUp($("#days-engaged"), Math.max(0, daysSince(SITE.engagement)));
    const clock = $("#live-clock");
    const tickClock = () => {
      const ms = Date.now() - parseDate(SITE.firstMessage);
      const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
      clock.textContent = `${h.toLocaleString("en")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
    };
    tickClock(); setInterval(tickClock, 1000);

    // timeline
    const tl = $("#timeline");
    SITE.timeline.forEach(it => {
      const li = el("li", "tl-item reveal");
      li.appendChild(el("div", "tl-dot", it.icon || "💗"));
      const card = el("div", "tl-card");
      card.innerHTML = `
        <div class="tl-date">${fmtDate(it.date)}</div>
        <div class="tl-ago">${ago(it.date)} · <bdi class="ar" dir="rtl">${fmtDateAr(it.date)}</bdi></div>
        <h3>${it.title.en}</h3>
        <h3 class="ar" dir="rtl">${it.title.ar}</h3>
        <p>${it.text.en}</p>
        <p class="ar" dir="rtl">${it.text.ar}</p>`;
      if (it.photo) {
        const img = el("img"); img.src = it.photo; img.alt = it.title.en; img.loading = "lazy";
        img.addEventListener("click", () => openLightbox(Math.max(0, photos.indexOf(it.photo))));
        card.appendChild(img);
      }
      li.appendChild(card);
      tl.appendChild(li);
    });

    // quote
    $("#quote-a").textContent = SITE.quote.a;
    $("#quote-b").textContent = SITE.quote.b;

    // gallery
    const grid = $("#grid");
    photos.forEach((src, i) => {
      const b = el("button", "reveal"); b.type = "button"; b.setAttribute("aria-label", `Photo ${i + 1}`);
      const img = el("img"); img.src = src; img.alt = ""; img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", () => openLightbox(i));
      grid.appendChild(b);
    });

    // reasons
    const cards = $("#cards");
    let flipped = 0;
    SITE.reasons.forEach((r, i) => {
      const c = el("button", "card reveal"); c.type = "button";
      c.innerHTML = `<div class="card-inner">
          <div class="card-face card-front"><span class="n">${i + 1}</span><span class="h">💗</span></div>
          <div class="card-face card-back"><span class="en">${r.en}</span><span class="ar" dir="rtl">${r.ar}</span></div>
        </div>`;
      c.addEventListener("click", () => {
        if (!c.classList.contains("flipped")) {
          flipped++;
          $("#reasons-count").textContent = flipped;
          if (flipped === SITE.reasons.length) confetti(200);
        }
        c.classList.add("flipped");
      });
      cards.appendChild(c);
    });

    // letter
    const L = SITE.letter;
    $("#letter-en").innerHTML = L.en.map(p => `<p>${p}</p>`).join("") + `<p class="sig">${L.signature.en}</p>`;
    $("#letter-ar").innerHTML = L.ar.map(p => `<p>${p}</p>`).join("") + `<p class="sig">${L.signature.ar}</p>`;
    $("#envelope").addEventListener("click", () => {
      const env = $("#envelope");
      if (env.classList.contains("open")) return;
      env.classList.add("open");
      $("#env-hint").hidden = true;
      setTimeout(() => { $("#letter-paper").hidden = false; $("#letter-paper").scrollIntoView({ behavior: "smooth", block: "start" }); }, 600);
    });
    document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === t));
      $("#letter-en").hidden = t.dataset.lang !== "en";
      $("#letter-ar").hidden = t.dataset.lang !== "ar";
    }));

    buildCake();
    buildQuiz();

    // future
    const fl = $("#future-list");
    SITE.future.forEach(f => {
      const li = el("li", "reveal");
      li.innerHTML = `<span class="ico">${f.icon}</span>
        <span class="t"><span>${f.en}</span><span class="ar" dir="rtl">${f.ar}</span></span>
        <span class="check">🤍</span>`;
      fl.appendChild(li);
    });

    // reveal on scroll
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(n => io.observe(n));

    // nav highlight
    const links = [...document.querySelectorAll("#nav a")];
    const navIO = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(a => { const s = $(a.getAttribute("href")); if (s) navIO.observe(s); });
  }

  // ------------------------------------------------------------- lightbox
  const lb = $("#lightbox"), lbImg = $("#lb-img");
  let lbIndex = 0;
  function openLightbox(i) { if (!photos.length) return; lbIndex = i; lbImg.src = photos[i]; lb.hidden = false; }
  const closeLb = () => { lb.hidden = true; };
  const move = d => { lbIndex = (lbIndex + d + photos.length) % photos.length; lbImg.src = photos[lbIndex]; };
  $(".lb-close").addEventListener("click", closeLb);
  $(".lb-prev").addEventListener("click", () => move(-1));
  $(".lb-next").addEventListener("click", () => move(1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  });
  let tx = null;
  lb.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (tx == null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
    tx = null;
  });

  // ------------------------------------------------------------- cake
  function buildCake() {
    const box = $("#candles");
    const N = SITE.age;
    let lit = N;
    let micStream = null, micRaf = null;

    for (let i = 0; i < N; i++) {
      const c = el("button", "candle"); c.type = "button"; c.setAttribute("aria-label", `Candle ${i + 1}`);
      const flame = el("span", "flame");
      flame.style.animationDelay = Math.random() * -0.5 + "s";
      c.appendChild(flame);
      c.addEventListener("click", () => blow(c));
      box.appendChild(c);
    }
    function blow(c) {
      if (c.classList.contains("out")) return;
      c.classList.add("out"); lit--;
      if (lit === 0) done();
    }
    function done() {
      stopMic();
      confetti(260); setTimeout(() => confetti(160), 600);
      $("#wish-msg").hidden = false;
      $("#relight-btn").hidden = false;
    }
    function stopMic() {
      if (micRaf) cancelAnimationFrame(micRaf);
      micRaf = null;
      if (micStream) micStream.getTracks().forEach(t => t.stop());
      micStream = null;
      $("#mic-btn").textContent = "🎤 Blow · انفخي";
    }
    $("#relight-btn").addEventListener("click", () => {
      box.querySelectorAll(".candle").forEach(c => c.classList.remove("out"));
      lit = N; $("#wish-msg").hidden = true; $("#relight-btn").hidden = true;
    });
    $("#mic-btn").addEventListener("click", async () => {
      if (micStream) { stopMic(); return; }
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch {
        // No microphone — blow them all out with one tap instead
        [...box.querySelectorAll(".candle:not(.out)")].forEach((c, i) => setTimeout(() => blow(c), i * 60));
        return;
      }
      $("#mic-btn").textContent = "🎤 Listening… · أسمعك…";
      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = new AC();
      const an = ac.createAnalyser(); an.fftSize = 512;
      ac.createMediaStreamSource(micStream).connect(an);
      const buf = new Uint8Array(an.fftSize);
      let last = 0;
      const loop = now => {
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (const v of buf) { const x = (v - 128) / 128; sum += x * x; }
        const rms = Math.sqrt(sum / buf.length);
        if (rms > 0.18 && now - last > 70) {
          last = now;
          const litC = box.querySelectorAll(".candle:not(.out)");
          const k = Math.min(litC.length, rms > 0.35 ? 3 : 1);
          for (let i = 0; i < k; i++) blow(litC[(Math.random() * litC.length) | 0]);
        }
        if (micStream) micRaf = requestAnimationFrame(loop); else ac.close();
      };
      micRaf = requestAnimationFrame(loop);
    });
  }

  // ------------------------------------------------------------- quiz
  function buildQuiz() {
    const box = $("#quiz-box");
    let i = 0, score = 0;
    function show() {
      const q = SITE.quiz[i];
      box.innerHTML = `
        <div class="q-progress">${i + 1} / ${SITE.quiz.length}</div>
        <p class="q-text">${q.q.en}</p>
        <p class="q-text ar" dir="rtl">${q.q.ar}</p>
        <div class="q-options"></div>
        <p class="q-feedback" aria-live="polite"></p>`;
      const opts = $(".q-options", box);
      q.options.forEach((o, k) => {
        const b = el("button", "q-opt", o); b.type = "button";
        b.addEventListener("click", () => answer(k));
        opts.appendChild(b);
      });
    }
    function answer(k) {
      const q = SITE.quiz[i];
      const btns = [...box.querySelectorAll(".q-opt")];
      btns.forEach(b => (b.disabled = true));
      btns[q.answer].classList.add("right");
      const fb = $(".q-feedback", box);
      if (k === q.answer) {
        score++;
        fb.innerHTML = q.note ? `${q.note.en}<br><span class="ar">${q.note.ar}</span>` : "Correct! 💗 · <span class='ar'>صح!</span>";
        confetti(50);
      } else {
        btns[k].classList.add("wrong");
        fb.innerHTML = q.note ? `${q.note.en}<br><span class="ar">${q.note.ar}</span>` : "Oops 😅 · <span class='ar'>أوبس!</span>";
      }
      const nx = el("button", "btn q-next", i < SITE.quiz.length - 1 ? "Next · التالي" : "See result · النتيجة");
      nx.type = "button";
      nx.addEventListener("click", () => { i++; i < SITE.quiz.length ? show() : result(); });
      box.appendChild(nx);
    }
    function result() {
      const total = SITE.quiz.length;
      const perfect = score === total;
      box.innerHTML = `<div class="q-result">
          <div class="num">${score} / ${total}</div>
          <p>${perfect ? "Perfect! You know us by heart 💗" : "You still know my heart best 💗"}</p>
          <p class="ar" dir="rtl">${perfect ? "ممتاز! تحفظين قصتنا عن ظهر قلب" : "ومع ذلك، أنتِ أكثر من يعرف قلبي"}</p>
          <button class="btn ghost" type="button">Play again · العبي مرة أخرى</button>
        </div>`;
      if (perfect) confetti(200);
      $("button", box).addEventListener("click", () => { i = 0; score = 0; show(); });
    }
    show();
  }

  // ------------------------------------------------------------- start
  if (store.get("unlocked") === "1") unlock(false);
  else setTimeout(() => $("#gate-input").focus({ preventScroll: true }), 300);
})();
