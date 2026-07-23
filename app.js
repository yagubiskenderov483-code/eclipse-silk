const telegramLinks = [...document.querySelectorAll(".profile-option")];
const enterButton = document.querySelector("#enter-button");
const channelButton = document.querySelector("#channel-button");
const soundToggle = document.querySelector("#sound-toggle");
const music = document.querySelector("#background-music");
const toast = document.querySelector("#toast");
const tiltCards = [...document.querySelectorAll(".profile-card, .profile-picker, .manager-card")];
const codeLines = [...document.querySelectorAll(".code-drift span")];
const codeSnippets = [
  "const orbit = await connect();",
  "if (signal) render(stars);",
  "function eclipse() { return light; }",
  "npm run universe",
  '{ status: "online" }',
  "for (const star of sky) glow(star);",
  '<Slik mode="orbit" />',
  'channel.open("@slikroadds");',
  "requestAnimationFrame(drawSpace);",
  "export default EclipseSlik;",
  "while (online) keepGlowing();",
  "git push origin universe",
  "const gravity = new Vector(0, 1);",
  "socket.emit('signal', 'online');",
  "await telegram.connect('@SlikRoadd');",
  "stars.map(point => point.glow());",
  "document.body.dataset.mode = 'cosmic';",
  "new Galaxy({ particles: 4096 });",
  "Promise.all(stars).then(ignite);",
  "const frequency = audio.analyse();",
  "router.navigate('/telegram');",
  "window.dispatchEvent(new Event('eclipse'));",
  "background.sync({ speed: 2 });",
  "console.log('ECLIPSE SLIK ONLINE');",
];

let toastTimer;
let codeSnippetIndex = codeLines.length;

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  codeLines.forEach((line) => {
    line.addEventListener("animationiteration", () => {
      line.textContent = codeSnippets[codeSnippetIndex % codeSnippets.length];
      codeSnippetIndex += 1;
    });
  });

  tiltCards.forEach((card) => {
    let frame;

    const resetTilt = () => {
      cancelAnimationFrame(frame);
      card.classList.remove("is-tilting");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--tilt-shift-x", "0px");
      card.style.setProperty("--tilt-shift-y", "0px");
    };

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const strength = event.pointerType === "touch" ? 5 : 8;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        card.classList.add("is-tilting");
        card.style.setProperty("--tilt-x", `${-y * strength}deg`);
        card.style.setProperty("--tilt-y", `${x * strength}deg`);
        card.style.setProperty("--tilt-shift-x", `${x * 5}px`);
        card.style.setProperty("--tilt-shift-y", `${y * 4}px`);
      });
    });

    card.addEventListener("pointerleave", resetTilt);
    card.addEventListener("pointerup", resetTilt);
    card.addEventListener("pointercancel", resetTilt);
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function openTelegram(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

telegramLinks.forEach((link) => {
  link.addEventListener("click", () => openTelegram(link.dataset.url));
});

enterButton.addEventListener("click", () => {
  enterButton.disabled = true;
  enterButton.querySelector("span").textContent = "Opening Telegram…";

  setTimeout(() => {
    document.body.animate(
      [
        { filter: "brightness(1)", transform: "scale(1)" },
        { filter: "brightness(1.35)", transform: "scale(1.012)" },
        { filter: "brightness(1)", transform: "scale(1)" },
      ],
      { duration: 650, easing: "ease-out" },
    );
    enterButton.disabled = false;
    enterButton.querySelector("span").textContent = "Open Telegram";
    openTelegram("https://t.me/SlikRoadd");
  }, 420);
});

channelButton.addEventListener("click", () => openTelegram("https://t.me/slikroadds"));

soundToggle.addEventListener("click", () => {
  if (!music) {
    showToast("Music is being added.");
    return;
  }

  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
});

if (music) {
  music.volume = 0.35;

  const syncMusicButton = () => {
    const playing = !music.paused;
    soundToggle.setAttribute("aria-pressed", String(playing));
    soundToggle.querySelector("span").textContent = playing ? "Pause music" : "Play music";
  };

  music.addEventListener("play", syncMusicButton);
  music.addEventListener("pause", syncMusicButton);
  music.play().catch(() => {
    syncMusicButton();

    const unlockMusic = (event) => {
      if (soundToggle.contains(event.target)) return;
      music.play().catch(() => {});
      document.removeEventListener("pointerdown", unlockMusic);
    };

    document.addEventListener("pointerdown", unlockMusic);
  });
}
