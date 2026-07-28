const slides = document.querySelectorAll(".slide");
const slider = document.getElementById("slider");
const music = document.getElementById("music");

const START_TIME = 111;
const END_TIME = 228;

let current = 0;
let started = false;
let isChanging = false;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function startMusic() {
    if (started) return;

    started = true;
    music.currentTime = START_TIME;

    music.play().catch(() => {
        started = false;
    });
}

music.addEventListener("timeupdate", () => {
    if (music.currentTime >= END_TIME) {
        music.pause();
        music.currentTime = END_TIME;
    }
});

function nextSlide() {

    if (isChanging) return;

    isChanging = true;

    setTimeout(() => {
        isChanging = false;
    }, 500);

    if (current === slides.length - 1) {

        current = 0;
        showSlide(current);

        music.pause();
        music.currentTime = START_TIME;
        started = false;

        return;
    }

    if (!started) {
        startMusic();
    }

    current++;
    showSlide(current);
}

slider.addEventListener("click", nextSlide);

showSlide(0);