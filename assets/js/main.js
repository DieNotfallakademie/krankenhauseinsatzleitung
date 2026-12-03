/* Navigation: Menü auf schmalen Bildschirmen */
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.setAttribute("aria-expanded", "false");
    var setze = function (offen) {
      nav.classList.toggle("open", offen);
      toggle.setAttribute("aria-expanded", offen ? "true" : "false");
      toggle.setAttribute("aria-label", offen ? "Menü schließen" : "Menü öffnen");
    };
    toggle.addEventListener("click", function () { setze(!nav.classList.contains("open")); });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setze(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setze(false); toggle.focus(); }
    });
  }
});

/* Vergrößerung von Produktansichten.
   Die Links führen ohne JavaScript direkt auf das Bild. Mit JavaScript öffnet sich ein
   <dialog>: Tastatur bedienbar, mit sichtbarem Schließen-Knopf, Escape schließt,
   der Fokus kehrt zum auslösenden Link zurück. */
document.addEventListener("DOMContentLoaded", function () {
  var links = document.querySelectorAll("a[data-lightbox]");
  if (!links.length || typeof HTMLDialogElement === "undefined") return;

  var dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Vergrößerte Produktansicht");
  dialog.innerHTML =
    '<div class="lightbox-inner">' +
    '<button type="button" class="lightbox-close">Schließen</button>' +
    '<img alt="" src="">' +
    '<p></p>' +
    '</div>';
  document.body.appendChild(dialog);
  var bild = dialog.querySelector("img");
  var text = dialog.querySelector("p");
  var zu = dialog.querySelector(".lightbox-close");
  var ausloeser = null;

  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      ausloeser = a;
      var vorschau = a.querySelector("img");
      bild.src = a.getAttribute("href");
      bild.alt = vorschau ? vorschau.alt : "";
      text.textContent = a.getAttribute("data-caption") || "";
      dialog.showModal();
      zu.focus();
    });
  });
  zu.addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { if (ausloeser) ausloeser.focus(); });
});

/* Kontaktformular: Anliegen aus der Adresse vorauswählen, Rückmeldung nach dem Absenden */
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("anfrage-formular");
  if (!form) return;
  var auswahl = document.getElementById("anliegen");
  var werte = { vorstellung: "Produktvorstellung anfragen", pilot: "Informationen zur Pilotpartnerschaft" };
  var param = new URLSearchParams(window.location.search).get("anliegen");
  if (auswahl && param && werte[param]) auswahl.value = werte[param];

  var status = document.getElementById("formular-status");
  form.addEventListener("submit", function () {
    if (!status) return;
    status.classList.remove("fehler");
    status.hidden = false;
    status.textContent = "Ihr E-Mail-Programm sollte sich mit der vorbereiteten Nachricht öffnen. Gesendet ist die Anfrage erst, wenn Sie dort auf Senden klicken. Falls sich nichts öffnet, schreiben Sie bitte direkt an kontakt@notfallakademie.org.";
  });
});
