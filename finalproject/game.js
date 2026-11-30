const players = document.querySelectorAll(".play");

players.forEach(btn => {
  const audio = document.getElementById(btn.dataset.audio);

  btn.addEventListener("click", () => {
    // stop the other clip so only one plays at a time
    players.forEach(other => {
      if (other !== btn) {
        document.getElementById(other.dataset.audio).pause();
        other.classList.remove("playing");
      }
    });

    if (audio.paused) {
      audio.play();
      btn.classList.add("playing");
    } else {
      audio.pause();
      btn.classList.remove("playing");
    }
  });

  audio.addEventListener("ended", () => btn.classList.remove("playing"));
});

