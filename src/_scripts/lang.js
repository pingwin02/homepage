(function () {
    const storedLang = localStorage.getItem("siteLang");

    function redirect(lang) {
        const path = location.pathname;
        if ((lang === "pl" && !path.startsWith("/pl")) || (lang === "en" && !path.startsWith("/en"))) {
            window.location.replace("/" + lang + "/");
        }
    }

    if (storedLang) {
        redirect(storedLang);
    } else if (location.pathname === "/" || location.pathname === "/index.html") {
        const userLang = navigator.language || navigator.userLanguage;
        redirect(userLang.startsWith("pl") ? "pl" : "en");
    }

    document.querySelectorAll(".lang-switch a").forEach((link) => {
        link.addEventListener("click", (e) => {
            const lang = e.target.getAttribute("href").replace(/\//g, "");
            localStorage.setItem("siteLang", lang);
        });
    });
})();
