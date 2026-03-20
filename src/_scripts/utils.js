function updateClock() {
  const clockElement = document.getElementById("clock");
  const now = new Date();

  const lang = document.documentElement.lang || "pl";

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  let ampm = "";

  let day = String(now.getDate()).padStart(2, "0");
  let month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();

  if (lang === "en") {
    ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
  }

  hours = String(hours).padStart(2, "0");

  const time = lang === "en" ? `${hours}:${minutes}:${seconds} ${ampm}` : `${hours}:${minutes}:${seconds}`;
  const date = lang === "en" ? `${month}/${day}/${year}` : `${day}.${month}.${year}`;

  clockElement.innerHTML = `${time}<br>${date}`;
}

// setInterval(updateClock, 1000);
// updateClock();

document.addEventListener("selectionchange", function () {
  const selection = window.getSelection().toString().trim();
  const hiddenLink = document.getElementById("hiddenLink");
  hiddenLink.style.display = selection.length > 0 ? "block" : "none";
});

document.addEventListener("DOMContentLoaded", function () {
  const yearElement = document.getElementById("copyright-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

let inputBuffer = "";
document.addEventListener("keydown", function (e) {
  inputBuffer += e.key.toLowerCase();
  inputBuffer = inputBuffer.slice(-5);

  if (inputBuffer === "barka") {
    window.location.href = "assets/barka/";
  }
});
