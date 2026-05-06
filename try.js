document.addEventListener("click", function () {
    const music = document.getElementById("bg-music");

    music.volume = 0;
    music.play();

    let vol = 0;
    let fade = setInterval(() => {
        if (vol < 1) {
            vol += 0.05;
            music.volume = vol;
        } else {
            clearInterval(fade);
        }
    }, 200);

}, { once: true });

