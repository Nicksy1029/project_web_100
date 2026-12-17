/*jslint browser, long, white */
(function () {
    "use strict";
    const form = document.querySelector(".request");
    const message = form.querySelector("output");
    const button = form.querySelector("button");

    function failure() {
        message.value = "Отправку не удалось подтвердить. Проверьте соединение и повторите попытку.";
    }

    form.onsubmit = function (event) {
        event.preventDefault();
        if (!window.formEndpoint) {
            message.value = "Заявка не отправлена. Адрес Formcarry не настроен.";
            return;
        }
        const request = new XMLHttpRequest();
        request.open("POST", window.formEndpoint);
        request.setRequestHeader("Accept", "application/json");
        request.responseType = "json";
        request.timeout = 20000;
        request.onload = function () {
            const data = request.response;
            if (request.status >= 200 && request.status < 300 && data?.code === 200 && data.status === "success") {
                form.reset();
                message.value = "Спасибо! Заявка принята.";
            } else {
                failure();
            }
        };
        request.onerror = failure;
        request.ontimeout = failure;
        request.onloadend = function () {
            button.disabled = false;
        };
        message.value = "Отправляем заявку…";
        button.disabled = true;
        request.send(new FormData(form));
    };
}());
