/* Convert Email Links into Popup Generators */
document.querySelectorAll(".email-link").forEach((emailLink) => {
    emailLink.addEventListener("click", (event) => {
        event.preventDefault();

        window.open("https://mailhide.io/e/9ATyLdcb", "mailhidepopup", "width=580,height=635");
    });
});