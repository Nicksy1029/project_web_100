/*jslint browser, long, white */
(function () {
    "use strict";
    const menu = document.querySelector(".menu");
    const toggle = menu.querySelector(".menu__toggle");
    const groups = menu.querySelectorAll("li button");
    const wide = window.matchMedia("(min-width:1000px)");

    function close() {
        toggle.setAttribute("aria-expanded", "false");
        groups.forEach(function (item) {
            item.setAttribute("aria-expanded", "false");
        });
    }

    toggle.onclick = function () {
        const open = toggle.getAttribute("aria-expanded") === "false";
        toggle.setAttribute("aria-expanded", String(open));
        groups.forEach(function (item) {
            item.setAttribute("aria-expanded", String(open));
        });
    };
    groups.forEach(function (item) {
        item.onclick = function () {
            const open = item.getAttribute("aria-expanded") === "false";
            if (wide.matches) {
                close();
            }
            item.setAttribute("aria-expanded", String(open));
        };
        item.parentElement.onmouseenter = function () {
            if (wide.matches) {
                close();
                item.setAttribute("aria-expanded", "true");
            }
        };
        item.parentElement.onmouseleave = function () {
            if (wide.matches) {
                item.setAttribute("aria-expanded", "false");
            }
        };
    });
    document.addEventListener("click", function (event) {
        if (!menu.contains(event.target) || event.target.closest("a")) {
            close();
        }
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menu.querySelector("[aria-expanded=true]")) {
            close();
            if (wide.matches) {
                menu.querySelector("a").focus();
            } else {
                toggle.focus();
            }
        }
    });
    menu.addEventListener("focusout", function (event) {
        if (event.relatedTarget && !menu.contains(event.relatedTarget)) {
            close();
        }
    });
    wide.addEventListener("change", close);
}());
