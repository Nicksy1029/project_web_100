/*jslint browser, long, white */
(function () {
    "use strict";
    const track = document.querySelector(".slider__track");
    const slides = Array.from(track.children);
    const buttons = document.querySelectorAll(".slider button");
    const number = document.querySelector(".slider b");
    let current = 0;
    let start;

    function adjust() {
        track.style.height = slides[current].offsetHeight + "px";
    }

    function move(step) {
        slides[current].inert = true;
        current = (current + step + slides.length) % slides.length;
        slides[current].inert = false;
        track.style.transform = "translateX(-" + (current * 100) + "%)";
        number.textContent = String(current + 1).padStart(2, "0");
        adjust();
    }

    buttons[0].onclick = function () {
        move(-1);
    };
    buttons[1].onclick = function () {
        move(1);
    };
    track.onpointerdown = function (event) {
        start = event.clientX;
    };
    track.onpointercancel = function () {
        start = undefined;
    };
    track.onpointerup = function (event) {
        if (Math.abs(event.clientX - start) > 40) {
            move(event.clientX < start ? 1 : -1);
        }
        start = undefined;
    };
    document.querySelector(".slider").onkeydown = function (event) {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            move(event.key === "ArrowRight" ? 1 : -1);
        }
    };
    window.addEventListener("resize", adjust);
    window.addEventListener("load", adjust);
    document.fonts.ready.then(adjust);
    adjust();
}());
