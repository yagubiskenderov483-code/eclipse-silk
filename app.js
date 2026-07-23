const options = [...document.querySelectorAll(".profile-option")];
const title = document.querySelector("#welcome-title");
const handle = document.querySelector("#profile-handle");
const status = document.querySelector("#profile-status");
const avatar = document.querySelector("#main-avatar");
const enterButton = document.querySelector("#enter-button");
const managerButton = document.querySelector("#manager-button");
const managerDialog = document.querySelector("#manager-dialog");
const nameInput = document.querySelector("#name-input");
const statusInput = document.querySelector("#status-input");
const saveButton = document.querySelector("#save-profile");
const soundToggle = document.querySelector("#sound-toggle");
const toast = document.querySelector("#toast");

let activeOption = options[0];
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function applyProfile(option) {
  const { name, handle: profileHandle, status: profileStatus, avatar: letter, color } = option.dataset;

  options.forEach((item) => {
    const selected = item === option;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });

  activeOption = option;
  avatar.classList.add("is-changing");

  setTimeout(() => {
    document.documentElement.style.setProperty("--accent", color);
    title.textContent = name;
    handle.textContent = profileHandle;
    status.textContent = profileStatus;
    avatar.textContent = letter;
    avatar.classList.remove("is-changing");
  }, 170);
}

options.forEach((option) => {
  option.addEventListener("click", () => applyProfile(option));
});

enterButton.addEventListener("click", () => {
  enterButton.disabled = true;
  enterButton.querySelector("span").textContent = "Entering orbit…";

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
    enterButton.querySelector("span").textContent = "Enter space";
    showToast(`Welcome aboard, ${activeOption.dataset.name}.`);
  }, 620);
});

managerButton.addEventListener("click", () => {
  nameInput.value = activeOption.dataset.name;
  statusInput.value = activeOption.dataset.status;
  managerDialog.showModal();
  setTimeout(() => nameInput.focus(), 80);
});

saveButton.addEventListener("click", (event) => {
  event.preventDefault();

  const nextName = nameInput.value.trim();
  const nextStatus = statusInput.value.trim();
  if (!nextName || !nextStatus) {
    showToast("Please complete both fields.");
    return;
  }

  const nextHandle = `@${nextName.toLowerCase().replace(/[^a-z0-9]+/g, "") || "profile"}`;
  const letter = nextName.slice(0, 1).toUpperCase();

  activeOption.dataset.name = nextName;
  activeOption.dataset.handle = nextHandle;
  activeOption.dataset.status = nextStatus;
  activeOption.dataset.avatar = letter;
  activeOption.querySelector("strong").textContent = nextName;
  activeOption.querySelector(".profile-option__avatar").textContent = letter;

  applyProfile(activeOption);
  managerDialog.close();
  showToast("Profile updated.");
});

soundToggle.addEventListener("click", () => {
  const enabled = soundToggle.getAttribute("aria-pressed") === "true";
  soundToggle.setAttribute("aria-pressed", String(!enabled));
  soundToggle.querySelector("span").textContent = enabled ? "Ambient muted" : "Ambient sound";
  showToast(enabled ? "Ambient sound muted." : "Ambient sound enabled.");
});

managerDialog.addEventListener("click", (event) => {
  if (event.target === managerDialog) {
    managerDialog.close();
  }
});
