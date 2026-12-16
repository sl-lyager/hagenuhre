const video = document.querySelector(".hero_video");
const muteBtn = document.querySelector("#mute_btn");
const pauseBtn = document.querySelector("#pause_btn");

// Slå lyd til og fra
muteBtn.addEventListener("click", function () {
  video.muted = !video.muted;

  if (video.muted) {
    muteBtn.textContent = "🔇";
    muteBtn.setAttribute("aria-label", "Slå lyden til");
  } else {
    muteBtn.textContent = "🔊";
    muteBtn.setAttribute("aria-label", "Slå lyden fra");
  }
});

// Afspil og sæt video på pause
pauseBtn.addEventListener("click", function () {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
});

video.addEventListener("play", function () {
  pauseBtn.textContent = "❚❚";
  pauseBtn.setAttribute("aria-label", "Sæt video på pause");
});

video.addEventListener("pause", function () {
  pauseBtn.textContent = "▶";
  pauseBtn.setAttribute("aria-label", "Afspil video");
});

// Respekter brugerens indstilling for reduceret bevægelse
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.pause();
}
