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


  const toParam = new URLSearchParams(window.location.search).get("to");
  $("guestName").textContent = toParam || "Nama Tamu";

  document.title = `${cfg.couple.shortTitle} — ${cfg.brand.tier} | ${cfg.brand.name}`;
  $("coverMonogram").textContent = cfg.couple.monogram;
  $("heroMonogram").textContent = cfg.couple.monogram;
  $("coverTitle").textContent = cfg.couple.shortTitle;
  $("heroNames").textContent = cfg.couple.shortTitle;
  $("closingTitle").textContent = cfg.couple.shortTitle;
  $("heroDate").textContent = cfg.couple.dateDisplay;
  if ($("staticDate")) $("staticDate").textContent = cfg.couple.fullDateDisplay || "Minggu, 18 Juli 2027";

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

  // Galeri 2 Foto + Lightbox
  if (Array.isArray(cfg.gallery) && $("galleryGrid")) {
    $("galleryGrid").innerHTML = cfg.gallery
      .map(
        (g, idx) => `
        <div class="g-frame ${g.frame || "rect"} anim ${idx % 2 === 0 ? "reveal-left" : "reveal-right"}" data-idx="${idx}" style="transition-delay:${idx * 120}ms">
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


  // Wedding Gift (1 Nomor Rekening)
  const giftDrawer = $("giftDrawer");
  const giftToggle = $("giftToggle");
  if (cfg.gift && giftDrawer && giftToggle) {
    giftDrawer.innerHTML = `
      <div class="gift-card">
        <div class="gc-top">
          <strong>${cfg.gift.bank}</strong>
          <button class="copy-btn" type="button" id="copyAccBtn">Salin</button>
        </div>
        <p style="font-family:var(--serif);font-size:21px;font-weight:700;color:var(--sage-dark);margin:2px 0;">${cfg.gift.number}</p>
        <p style="font-size:12px;color:var(--muted);">a.n. ${cfg.gift.owner}</p>
      </div>`;
    giftToggle.addEventListener("click", () => {
      const open = giftDrawer.classList.toggle("open");
      giftToggle.textContent = open ? "Tutup Rekening" : "Kirim Tanda Kasih";
    });
    const copyBtn = $("copyAccBtn");
    copyBtn.addEventListener("click", () => {
      const text = String(cfg.gift.number || "");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast("Nomor rekening tersalin")).catch(() => showToast("Gagal menyalin"));
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); showToast("Nomor rekening tersalin"); } catch { showToast("Gagal menyalin"); }
        ta.remove();
      }
    });
  }
})();