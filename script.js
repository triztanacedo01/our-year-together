const screens = [...document.querySelectorAll("[data-screen]")];
const stepLabel = document.querySelector("#step-label");
const stepNumber = document.querySelector("#step-number");
const labels = ["A YEAR OF US", "GATHERING MEMORIES", "OUR THEME SONG", "THE BEGINNING", "OUR YEAR IN NUMBERS", "FAVORITE MOMENTS", "PHOTO COLLAGE", "BEST LAUGH", "PRO TAMPOHIN", "I CHOOSE YOU", "ONE LAST FILE", "OPEN YOUR LETTER", "A NOTE FOR YOU", "SAVED WITH LOVE", "ONE MORE QUESTION", "A YEAR WITH YOU"];
let currentScreen = 0;
let currentMemory = 0;
let loadingTimer;
let typingTimer;
let isTransitioning = false;
const themeAudio = document.querySelector("#theme-song");
const themePlay = document.querySelector("#theme-play");
const themeSeek = document.querySelector("#theme-seek");
const themeTime = document.querySelector("#theme-time");
const themeStatus = document.querySelector("#theme-status");
const miniSong = document.querySelector("#mini-song");
let themeStarted = false;

function updateThemeButton() {
  themePlay.textContent = themeAudio.paused ? "Play" : "Pause";
  themePlay.setAttribute("aria-label", themeAudio.paused ? "Play our theme song" : "Pause our theme song");
  document.querySelector(".music-card").classList.toggle("is-playing", !themeAudio.paused);
  miniSong.hidden = !themeStarted;
  miniSong.innerHTML = themeAudio.ended ? "♫ <span>Replay song</span>" : themeAudio.paused ? "♫ <span>Resume song</span>" : "♫ <span>Pause song</span>";
  miniSong.setAttribute("aria-label", themeAudio.ended ? "Replay theme song" : themeAudio.paused ? "Resume theme song" : "Pause theme song");
}
function pauseThemeSong() {
  themeAudio.pause();
  updateThemeButton();
}
themePlay.addEventListener("click", async () => {
  if (!themeAudio.paused) { pauseThemeSong(); return; }
  try {
    await themeAudio.play();
    themeStatus.textContent = "Playing our song. ♡";
  } catch {
    themeStatus.textContent = "Could not play the song file. Check the music folder and filename.";
  }
});
themeAudio.addEventListener("play", () => { themeStarted = true; themeStatus.textContent = "Playing our song. ♡"; updateThemeButton(); });
themeAudio.addEventListener("pause", updateThemeButton);
themeAudio.addEventListener("ended", () => { themeStatus.textContent = "That’s our song. ♡"; updateThemeButton(); });
miniSong.addEventListener("click", async () => {
  if (!themeAudio.paused) { pauseThemeSong(); return; }
  if (themeAudio.ended) themeAudio.currentTime = 0;
  try { await themeAudio.play(); }
  catch { themeStatus.textContent = "Could not play the song file. Check the music folder and filename."; }
});
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}
function updateThemeProgress() {
  const duration = themeAudio.duration || 0;
  themeSeek.value = duration ? String(themeAudio.currentTime / duration * 100) : "0";
  themeTime.textContent = `${formatTime(themeAudio.currentTime)} / ${formatTime(duration)}`;
}
themeAudio.addEventListener("timeupdate", updateThemeProgress);
themeAudio.addEventListener("loadedmetadata", updateThemeProgress);
themeSeek.addEventListener("input", () => {
  if (Number.isFinite(themeAudio.duration)) themeAudio.currentTime = themeAudio.duration * Number(themeSeek.value) / 100;
});
updateThemeButton();

function showScreen(index) {
  if (isTransitioning || index === currentScreen) return;
  const previous = screens.find(screen => screen.classList.contains("active"));
  const activate = () => {
    screens.forEach(screen => screen.classList.remove("active", "fold-in", "fold-out"));
    const next = screens[index];
    next.classList.add("active", "fold-in");
    currentScreen = index;
    stepLabel.textContent = labels[index];
    stepNumber.textContent = `${String(index + 1).padStart(2, "0")} / ${screens.length}`;
    document.body.classList.toggle("memory-view", index === 5);
    setTimeout(() => next.classList.remove("fold-in"), 950);
    isTransitioning = false;
    if (index === 1) loadMemories();
    if (index === 4) animateCounts();
    if (index === 12) typeLetter();
    if (index === 15) startFireworks();
    else stopFireworks();
  };
  if (!previous) { activate(); return; }
  isTransitioning = true;
  previous.classList.add("fold-out");
  setTimeout(activate, 520);
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(Number(button.dataset.next)));
});
const virusButton = document.querySelector("#virus-fix");
const virusMessages = [...document.querySelectorAll("#virus-messages li")];
const virusAlert = document.querySelector("#virus-alert");
let repairClicks = 0;
let lastErrorPosition = { x: 0, y: 0 };
document.querySelector("#virus-button-label").textContent = "Fix";
virusAlert.querySelector(".virus-top span:nth-child(2)").textContent = "Error";
virusAlert.querySelector(".virus-top span:last-child").textContent = "X";
virusButton.addEventListener("click", () => {
  if (repairClicks >= virusMessages.length) return;
  const message = virusMessages[repairClicks];
  repairClicks++;
  document.querySelector("#virus-message").textContent = message.textContent;
  document.querySelector("#virus-count").textContent = `${repairClicks} / ${virusMessages.length} FIXES`;
  document.querySelector("#virus-progress-fill").style.width = `${repairClicks / virusMessages.length * 100}%`;
  const xLimit = Math.max(14, Math.min(190, (innerWidth - virusAlert.offsetWidth) / 2 - 18));
  const yLimit = Math.max(18, Math.min(135, (innerHeight - virusAlert.offsetHeight) / 2 - 65));
  let position = { x: 0, y: 0 };
  for (let attempt = 0; attempt < 12; attempt++) {
    position = { x: Math.round((Math.random() * 2 - 1) * xLimit), y: Math.round((Math.random() * 2 - 1) * yLimit) };
    if (Math.hypot(position.x - lastErrorPosition.x, position.y - lastErrorPosition.y) > Math.max(28, Math.min(xLimit, yLimit) * .55)) break;
  }
  lastErrorPosition = position;
  virusAlert.style.transform = `translate(${position.x}px, ${position.y}px)`;
  virusAlert.classList.remove("shake");
  void virusAlert.offsetWidth;
  virusAlert.classList.add("shake");
  if (repairClicks === virusMessages.length) {
    virusAlert.classList.add("cleaned");
    document.querySelector("#virus-alert-status").textContent = "REPAIR SUCCESSFUL";
    virusButton.disabled = true;
    setTimeout(() => showScreen(1), 950);
  }
});
document.querySelector("[data-restart]").addEventListener("click", () => {
  repairClicks = 0;
  lastErrorPosition = { x: 0, y: 0 };
  document.querySelector("#virus-message").textContent = "Click FIX to save your unsaved 2026 memories.";
  document.querySelector("#virus-count").textContent = `0 / ${virusMessages.length} FIXES`;
  document.querySelector("#virus-progress-fill").style.width = "0%";
  document.querySelector("#virus-alert-status").textContent = "MEMORY FILE ERROR";
  virusButton.disabled = false;
  virusAlert.style.transform = "";
  virusAlert.classList.remove("cleaned", "shake");
  showMemory(0);
  themeAudio.currentTime = 0;
  themeStarted = false;
  themeStatus.textContent = "Tap play whenever you are ready.";
  updateThemeButton();
  showScreen(0);
});
document.querySelector("#open-letter").addEventListener("click", event => {
  const button = event.currentTarget;
  if (button.disabled) return;
  button.disabled = true;
  button.classList.add("opened");
  setTimeout(() => showScreen(12), 1250);
});

function loadMemories() {
  const messages = [...document.querySelectorAll("#loading-lines span")].map(line => line.textContent);
  const fill = document.querySelector("#loading-fill");
  const message = document.querySelector("#loading-message");
  let progress = 0;
  clearInterval(loadingTimer);
  fill.style.width = "0%";
  loadingTimer = setInterval(() => {
    progress += 25;
    fill.style.width = `${progress}%`;
    message.textContent = messages[Math.min(progress / 25 - 1, messages.length - 1)];
    if (progress >= 100) { clearInterval(loadingTimer); setTimeout(() => showScreen(2), 700); }
  }, 850);
}

// Change the numbers in the data-count attributes directly in index.html.
function animateCounts() {
  document.querySelectorAll("[data-count]").forEach((element, item) => {
    const end = Number(element.dataset.count);
    const started = performance.now();
    const duration = 850 + item * 180;
    function tick(now) {
      const t = Math.min(1, (now - started) / duration);
      element.textContent = Math.round(end * (1 - Math.pow(1 - t, 3))).toLocaleString();
      if (t < 1 && currentScreen === 4) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

const memories = [...document.querySelectorAll(".memory")];
const memoryCount = document.querySelector("#memory-count");
function showMemory(index) {
  currentMemory = (index + memories.length) % memories.length;
  memories.forEach((memory, i) => memory.classList.toggle("active", i === currentMemory));
  memoryCount.textContent = `${String(currentMemory + 1).padStart(2, "0")} / ${String(memories.length).padStart(2, "0")}`;
  document.querySelector("#next-memory").innerHTML = currentMemory === memories.length - 1 ? 'Continue to awards <span>→</span>' : 'Next photo <span>→</span>';
}
document.querySelector("#prev-memory").addEventListener("click", () => showMemory(currentMemory - 1));
document.querySelector("#next-memory").addEventListener("click", () => currentMemory === memories.length - 1 ? showScreen(6) : showMemory(currentMemory + 1));

function typeLetter() {
  const letter = document.querySelector("#letter-text");
  const fullText = letter.textContent.trim();
  const screen = letter.closest(".screen");
  clearInterval(typingTimer);
  screen.classList.remove("letter-done");
  letter.textContent = "";
  let position = 0;
  typingTimer = setInterval(() => {
    letter.textContent += fullText[position++];
    if (position >= fullText.length) {
      clearInterval(typingTimer);
      screen.classList.add("letter-done");
    }
  }, 28);
}

// Split the easy-to-edit HTML photo list into two seamless, auto-moving rows.
function setupCollage() {
  const collage = document.querySelector(".collage");
  const tiles = [...collage.querySelectorAll(":scope > .collage-tile")];
  const toggle = document.querySelector("#collage-toggle");
  const shouldPause = false;
  for (let rowIndex = 0; rowIndex < 2; rowIndex++) {
    const row = document.createElement("div");
    row.className = `collage-row ${rowIndex ? "reverse" : ""}`;
    const track = document.createElement("div");
    track.className = "collage-track";
    const group = document.createElement("div");
    group.className = "collage-group";
    tiles.slice(rowIndex * 6, rowIndex * 6 + 6).forEach(tile => group.append(tile));
    const duplicate = group.cloneNode(true);
    duplicate.setAttribute("aria-hidden", "true");
    duplicate.querySelectorAll("a,button,input,[tabindex]").forEach(el => el.setAttribute("tabindex", "-1"));
    track.append(group, duplicate);
    row.append(track);
    collage.append(row);
  }
  function pauseCollage(paused) {
    collage.classList.toggle("paused", paused);
    toggle.textContent = paused ? "Play photos" : "Pause photos";
    toggle.setAttribute("aria-pressed", String(paused));
  }
  pauseCollage(shouldPause);
  toggle.addEventListener("click", () => pauseCollage(!collage.classList.contains("paused")));
}
setupCollage();

// Photo paths are regular img src values in index.html. Missing files leave the pretty placeholder visible.
document.querySelectorAll(".photo").forEach(photo => {
  photo.addEventListener("load", () => photo.closest(".photo-wrap, .collage-tile")?.classList.add("has-photo"));
  photo.addEventListener("error", () => { photo.style.display = "none"; });
  if (photo.complete && photo.naturalWidth) photo.closest(".photo-wrap, .collage-tile")?.classList.add("has-photo");
});

const canvas = document.querySelector("#fireworks");
const context = canvas.getContext("2d");
let particles = [];
let animationFrame;
let fireworksActive = false;
let lastBurst = 0;
function resizeCanvas() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}
addEventListener("resize", resizeCanvas);
resizeCanvas();
function burst() {
  const x = innerWidth * (.2 + Math.random() * .6);
  const y = innerHeight * (.13 + Math.random() * .48);
  const colors = ["#bd586b", "#e6a394", "#d6b77b", "#987baf", "#e9c3ba"];
  for (let i = 0; i < 44; i++) {
    const angle = Math.PI * 2 * i / 44;
    const speed = 1 + Math.random() * 2;
    particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 55, color: colors[Math.floor(Math.random() * colors.length)] });
  }
}
function draw(time) {
  if (!fireworksActive) return;
  context.clearRect(0, 0, innerWidth, innerHeight);
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && time - lastBurst > 900) { burst(); lastBurst = time; }
  particles = particles.filter(particle => particle.life > 0);
  for (const particle of particles) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += .018;
    particle.life--;
    context.globalAlpha = particle.life / 55;
    context.fillStyle = particle.color;
    context.beginPath();
    context.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
  if (reducedMotion && particles.length === 0) { fireworksActive = false; return; }
  animationFrame = requestAnimationFrame(draw);
}
function startFireworks() {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  fireworksActive = true;
  lastBurst = performance.now() - 500;
  burst();
  if (reducedMotion) { burst(); burst(); }
  animationFrame = requestAnimationFrame(draw);
}
function stopFireworks() {
  fireworksActive = false;
  cancelAnimationFrame(animationFrame);
  context.clearRect(0, 0, innerWidth, innerHeight);
  particles = [];
}

showScreen(0);
