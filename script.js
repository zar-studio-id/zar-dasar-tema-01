(() => {
  const cfg = window.DASAR_CONFIG;
  if (!cfg) return;
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function copyText(val, label) {
    navigator.clipboard?.writeText(val).then(
      () => showToast(`${label} disalin`),
      () => showToast(val)
    );
  }

  const toParam = new URLSearchParams(window.location.search).get("to");
  $("guestName").textContent = toParam || "Nama Tamu";

  document.title = `${cfg.couple.shortTitle} — ${cfg.brand.tier} | ${cfg.brand.name}`;
  $("coverMonogram").textContent = cfg.couple.monogram;
  $("heroMonogram").textContent = cfg.couple.monogram;
  $("coverTitle").textContent = cfg.couple.shortTitle;
  $("heroNames").textContent = cfg.couple.shortTitle;
  $("closingTitle").textContent = cfg.couple.shortTitle;
  $("heroDate").textContent = cfg.couple.dateDisplay;

  $("coverPhoto").src = cfg.couple.coverPhoto;
  $("quoteText").textContent = cfg.quote.text;
  $("quoteSource").textContent = cfg.quote.source;

  $("bridePhoto").src = cfg.couple.bride.photo;
  $("brideNick").textContent = cfg.couple.bride.nick;
  $("brideName").textContent = cfg.couple.bride.fullName;
  $("brideParent").textContent = cfg.couple.bride.childOrder;

  $("groomPhoto").src = cfg.couple.groom.photo;
  $("groomNick").textContent = cfg.couple.groom.nick;
  $("groomName").textContent = cfg.couple.groom.fullName;
  $("groomParent").textContent = cfg.couple.groom.childOrder;

  if (cfg.layers && cfg.layers.background) {
    $("bgLayer").style.backgroundImage = `url('${cfg.layers.background}')`;
    document.querySelectorAll("[data-layer='background']").forEach((el) => {
      el.style.backgroundImage = `url('${cfg.layers.background}')`;
    });
  }

  $("brandHome").textContent = cfg.brand.name;
  $("brandHome").href = cfg.brand.instagram;
  $("brandIg").textContent = cfg.brand.instagramHandle;
  $("brandIg").href = cfg.brand.instagram;
  $("brandWa").href = cfg.brand.whatsapp;

  $("eventsStack").innerHTML = cfg.events
    .map(
      (ev, i) => `
      <div class="ev-card anim reveal-rise" style="transition-delay:${i * 100}ms">
        <h3>${ev.title}</h3>
        <p class="ev-day">${ev.day}</p>
        <p class="ev-num">${ev.dateNum}</p>
        <p class="ev-my">${ev.monthYear}</p>
        <p class="ev-time">${ev.time}</p>
        <p class="ev-venue"><strong>${ev.venue}</strong></p>
        <p class="ev-addr">${ev.address}</p>
        <a class="btn-main" href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer">Lihat Lokasi</a>
      </div>`
    )
    .join("");

  // Galeri 3 Bingkai + Lightbox
  if (Array.isArray(cfg.gallery) && $("galleryGrid")) {
    $("galleryGrid").innerHTML = cfg.gallery
      .map(
        (g, idx) => `
        <div class="g-frame ${g.frame || "rect"} anim reveal-zoom" data-idx="${idx}" style="transition-delay:${idx * 100}ms">
          <img src="${g.src}" alt="${g.caption || `Foto ${idx + 1}`}" loading="lazy" />
        </div>`
      )
      .join("");
    const lb = $("lb");
    $("galleryGrid").addEventListener("click", (e) => {
      const card = e.target.closest(".g-frame");
      if (!card) return;
      const item = cfg.gallery[Number(card.dataset.idx)];
      $("lbImg").src = item.src;
      $("lbCap").textContent = item.caption || "";
      lb.classList.add("open");
    });
    $("lbX").addEventListener("click", () => lb.classList.remove("open"));
    lb.addEventListener("click", (e) => {
      if (e.target === lb) lb.classList.remove("open");
    });
  }

  $("giftList").innerHTML = cfg.gifts
    .map(
      (g) => `
      <div class="gift-card">
        <div class="gc-top">
          <strong>${g.bank}</strong>
          <button class="copy-btn" type="button" data-copy="${g.accountNumber}" data-label="${g.bank}">Copy</button>
        </div>
        <div style="font-size:15px;font-weight:700;letter-spacing:0.06em;">${g.accountNumber}</div>
        <div style="font-size:12px;color:#656e5f;">a.n. ${g.accountName}</div>
      </div>`
    )
    .join("");

  $("giftBtn").addEventListener("click", () => $("giftDrawer").classList.toggle("open"));
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".copy-btn");
    if (b) copyText(b.dataset.copy, b.dataset.label);
  });
  $("heroSaveBtn").addEventListener("click", () => $("saveDateSection").scrollIntoView({ behavior: "smooth" }));

  const audio = $("bgAudio");
  const musicBtn = $("musicBtn");
  if (cfg.audioUrl) audio.src = cfg.audioUrl;
  let playing = false;

  function playMusic() {
    if (!cfg.audioUrl) return;
    audio.play().then(() => {
      playing = true;
      musicBtn.classList.add("playing");
      musicBtn.textContent = "♪";
    }).catch(() => {});
  }

  musicBtn.addEventListener("click", () => {
    if (!cfg.audioUrl) return;
    if (playing) {
      audio.pause();
      playing = false;
      musicBtn.classList.remove("playing");
      musicBtn.textContent = "✕";
    } else {
      playMusic();
    }
  });

  $("openBtn").addEventListener("click", () => {
    $("cover").classList.add("opened");
    document.body.classList.remove("locked");
    $("heroStage").classList.add("play");
    musicBtn.classList.add("visible");
    window.scrollTo({ top: 0, behavior: "instant" });
    playMusic();
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".anim").forEach((el) => io.observe(el));

  const targetMs = new Date(cfg.couple.targetDateISO).getTime();
  function cdTick() {
    const diff = Math.max(0, targetMs - Date.now());
    $("cdD").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    $("cdH").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    $("cdM").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    $("cdS").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }
  cdTick();
  setInterval(cdTick, 1000);

  const STORE = "zar_dasar_repo_wishes_v1";
  const isDemo = Boolean(cfg.demoMode);
  let wishes = [];
  try {
    const s = JSON.parse(localStorage.getItem(STORE) || "null");
    wishes = Array.isArray(s) && s.length ? s : [...cfg.initialWishes];
  } catch {
    wishes = [...cfg.initialWishes];
  }

  function esc(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderWishes() {
    $("cHadir").textContent = wishes.filter((w) => w.attendance === "Hadir").length;
    $("cTidak").textContent = wishes.filter((w) => w.attendance === "Tidak Hadir").length;
    $("wList").innerHTML = wishes
      .map(
        (w) => `
        <div class="w-item">
          <div class="w-top"><strong>${esc(w.name)}</strong><span class="w-badge">${esc(w.attendance)}</span></div>
          <p>${esc(w.message)}</p>
          <small>${esc(w.time || "Baru saja")}</small>
        </div>`
      )
      .join("");
  }
  renderWishes();

  if (!isDemo && cfg.rsvpEndpoint) {
    fetch(cfg.rsvpEndpoint)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length) {
          wishes = [...data].reverse().map((row) => ({
            name: row.Nama || row.name || "Tamu",
            attendance: row.Kehadiran || row.attendance || "Hadir",
            message: row.Ucapan || row.message || "",
            time: row.Timestamp || row.time || "Baru saja"
          })).filter((w) => w.message);
          if (wishes.length) renderWishes();
        }
      })
      .catch(() => {});
  }

  $("rsvpForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const entry = {
      name: $("rName").value.trim(),
      message: $("rMsg").value.trim(),
      attendance: $("rAtt").value,
      time: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
    };
    if (!entry.name || !entry.message) return;

    wishes.unshift(entry);
    try { localStorage.setItem(STORE, JSON.stringify(wishes)); } catch {}
    renderWishes();
    e.target.reset();
    showToast(isDemo ? "Ucapan tersimpan (mode demo)" : "Ucapan terkirim");

    if (!isDemo && cfg.rsvpEndpoint) {
      try {
        await fetch(cfg.rsvpEndpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            data: [{ Timestamp: entry.time, Nama: entry.name, Kehadiran: entry.attendance, Ucapan: entry.message }]
          })
        });
      } catch {}
    }
  });
})();