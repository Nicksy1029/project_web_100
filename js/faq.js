/*jslint browser, long, white */
(function () {
    "use strict";
    const questions = document.querySelectorAll(".faq button");

    questions.forEach(function (question) {
        question.onclick = function () {
            const expand = question.getAttribute("aria-expanded") === "false";
            questions.forEach(function (item) {
                const visible = item === question && expand;
                item.setAttribute("aria-expanded", String(visible));
                document.getElementById(item.getAttribute("aria-controls")).hidden = !visible;
            });
        };
    });
}());
