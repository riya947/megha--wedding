(function () {
  "use strict";

  // EDITABLE DETAILS
  const weddingDate = new Date("2027-02-15T20:00:00+05:30");
  // Add family WhatsApp number as country code and digits only, e.g. "919876543210".
  const familyWhatsAppNumber = "";

  const stage = document.getElementById("envelopeStage");
  const openButton = document.getElementById("openEnvelope");
  const main = document.getElementById("mainContent");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function addPetals() {
    const container = stage.querySelector(".petals");
    if (!container) return;
    for (let i = 0; i < 18; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = Math.random() * 100 + "%";
      petal.style.animationDuration = 6 + Math.random() * 8 + "s";
      petal.style.animationDelay = Math.random() * 7 + "s";
      petal.style.setProperty("--drift", (Math.random() * 180 - 90) + "px");
      container.appendChild(petal);
    }
  }

  function addSparkles() {
    const container = stage.querySelector(".sparkles");
    if (!container) return;
    for (let i = 0; i < 24; i++) {
      const spark = document.createElement("span");
      spark.className = "spark";
      spark.style.left = 5 + Math.random() * 90 + "%";
      spark.style.top = 8 + Math.random() * 85 + "%";
      spark.style.animationDelay = Math.random() * 3 + "s";
      container.appendChild(spark);
    }
  }

  function revealMain() {
    stage.classList.add("opened");
    main.classList.add("ready");
    main.setAttribute("aria-hidden", "false");
    document.body.classList.remove("locked");
    window.setTimeout(function () { stage.style.display = "none"; }, reducedMotion ? 0 : 1000);
  }

  function startFlowerRain() {
    if (reducedMotion) return;
    const rain = document.createElement("div");
    rain.className = "opening-flowers";
    rain.setAttribute("aria-hidden", "true");
    document.body.appendChild(rain);
    for (let i = 0; i < 70; i++) {
      const petal = document.createElement("span");
      petal.className = "rain-petal";
      petal.style.left = (Math.random() * 100) + "%";
      petal.style.animationDelay = (Math.random() * 1.5) + "s";
      petal.style.setProperty("--fall-time", (3.5 + Math.random() * 3) + "s");
      petal.style.setProperty("--drift", (Math.random() * 220 - 110) + "px");
      petal.style.setProperty("--petal", ["#dfa8ad", "#efc4c4", "#d8bd78", "#f1ded0"][i % 4]);
      rain.appendChild(petal);
    }
    window.setTimeout(function () { rain.remove(); }, 8000);
  }

  openButton.addEventListener("click", function () {
    if (openButton.classList.contains("opening")) return;
    openButton.classList.add("opening");
    document.getElementById("openEnvelope").setAttribute("aria-expanded", "true");
    startFlowerRain();
    window.setTimeout(revealMain, reducedMotion ? 100 : 1900);
  });

  addPetals();
  addSparkles();
  document.body.classList.add("locked");

  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  document.querySelectorAll(".reveal").forEach(function (element) {
    if (observer) observer.observe(element);
    else element.classList.add("visible");
  });

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", function () {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  function updateCountdown() {
    const now = new Date();
    const remaining = weddingDate.getTime() - now.getTime();
    const countdown = document.getElementById("countdown");
    const message = document.getElementById("countdownMessage");
    if (remaining <= 0) {
      countdown.hidden = true;
      message.hidden = false;
      return;
    }
    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    document.getElementById("days").textContent = String(days);
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  document.querySelectorAll("img[data-fallback]").forEach(function (image) {
    image.addEventListener("error", function () {
      if (image.src.endsWith(image.dataset.fallback) || image.dataset.failed) return;
      image.dataset.failed = "true";
      image.src = image.dataset.fallback;
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  document.querySelectorAll(".gallery-item").forEach(function (item) {
    item.addEventListener("click", function () {
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = item.querySelector("img").alt;
      lightbox.hidden = false;
    });
  });
  function closeLightbox() { lightbox.hidden = true; lightboxImage.removeAttribute("src"); }
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (event) { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (event) { if (event.key === "Escape" && !lightbox.hidden) closeLightbox(); });

  const blessingModal = document.getElementById("blessingModal");
  const blessingForm = document.getElementById("blessingForm");
  const blessingWall = document.getElementById("blessingWall");

  function getBlessings() {
    try { return JSON.parse(localStorage.getItem("megha-aarav-blessings") || "[]"); }
    catch (error) { return []; }
  }

  function saveBlessings(blessings) {
    try { localStorage.setItem("megha-aarav-blessings", JSON.stringify(blessings.slice(-12))); }
    catch (error) {}
  }

  function renderBlessings() {
    blessingWall.innerHTML = "";
    getBlessings().slice().reverse().forEach(function (blessing) {
      const note = document.createElement("article");
      note.className = "blessing-note";
      const name = document.createElement("strong");
      const message = document.createElement("span");
      name.textContent = blessing.name;
      message.textContent = blessing.message;
      note.appendChild(name);
      note.appendChild(message);
      blessingWall.appendChild(note);
    });
  }

  function openBlessings() {
    blessingModal.hidden = false;
    document.getElementById("blessingName").focus();
  }

  function closeBlessings() {
    blessingModal.hidden = true;
  }

  document.querySelectorAll(".blessing-open").forEach(function (button) {
    button.addEventListener("click", openBlessings);
  });
  document.getElementById("blessingClose").addEventListener("click", closeBlessings);
  blessingModal.addEventListener("click", function (event) { if (event.target === blessingModal) closeBlessings(); });
  blessingForm.addEventListener("submit", function (event) {
    event.preventEvent = true;
    event.preventDefault();
    const name = document.getElementById("blessingName").value.trim();
    const message = document.getElementById("blessingMessage").value.trim();
    if (!name || !message) return;
    const blessings = getBlessings();
    blessings.push({ name: name, message: message });
    saveBlessings(blessings);
    renderBlessings();
    blessingForm.reset();
    closeBlessings();
    showToast("Your blessing has been added.");
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !blessingModal.hidden) closeBlessings();
  });
  renderBlessings();

  const whatsappFamily = document.getElementById("whatsappFamily");
  if (familyWhatsAppNumber) {
    whatsappFamily.href = "https://wa.me/" + familyWhatsAppNumber;
  } else {
    whatsappFamily.addEventListener("click", function (event) {
      event.preventEvent = true;
      event.preventDefault();
      showToast("Add the family WhatsApp number in script.js.");
    });
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }

  document.getElementById("shareButton").addEventListener("click", async function () {
    const shareData = { title: "Megha & Aarav's Wedding", text: "Join us for Megha & Aarav's wedding celebration.", url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else window.open("https://wa.me/?text=" + encodeURIComponent(shareData.text + " " + shareData.url), "_blank", "noopener");
    } catch (error) {
      if (error && error.name !== "AbortError") showToast("Sharing is unavailable in this browser.");
    }
  });

  let audioContext = null;
  let musicNodes = [];
  let musicPlaying = false;
  const musicButton = document.getElementById("musicControl");
  function stopMusic() {
    musicNodes.forEach(function (node) { try { node.stop(); } catch (e) {} });
    musicNodes = [];
  }
  musicButton.addEventListener("click", function () {
    if (musicPlaying) {
      stopMusic();
      musicPlaying = false;
      musicButton.classList.remove("playing");
      musicButton.setAttribute("aria-pressed", "false");
      musicButton.setAttribute("aria-label", "Play background music");
      musicButton.querySelector("b").textContent = "Play Music";
      return;
    }
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") audioContext.resume();
    const master = audioContext.createGain();
    master.gain.value = 0.025;
    master.connect(audioContext.destination);
    [220, 277.18, 329.63].forEach(function (frequency, index) {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.5 : 0.18;
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      musicNodes.push(oscillator);
    });
    musicPlaying = true;
    musicButton.classList.add("playing");
    musicButton.setAttribute("aria-pressed", "true");
    musicButton.setAttribute("aria-label", "Pause background music");
    musicButton.querySelector("b").textContent = "Pause Music";
  });
})();
