const showroom = document.querySelector("[data-showroom]");
const player = showroom.querySelector("video");
const nameLabel = showroom.querySelector("[data-specimen-name]");
const controls = showroom.querySelector("[data-showroom-controls]");
const mediaFolder = new URL(".", player.src);
let selected = controls.querySelector('[aria-pressed="true"]');

for (const button of controls.querySelectorAll("[data-specimen]")) {
  button.addEventListener("click", () => {
    if (selected === button) return;

    const name = button.textContent.trim();
    const asset = `specimen-${button.dataset.specimen}`;
    player.pause();
    player.poster = new URL(`${asset}.webp`, mediaFolder).href;
    player.src = new URL(`${asset}.mp4`, mediaFolder).href;
    player.setAttribute("aria-label", `${name} turntable`);
    nameLabel.textContent = name;
    selected.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    selected = button;
  });
}

controls.hidden = false;
