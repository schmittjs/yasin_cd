// ==========================================
// Einstellungen
// ==========================================

// Start des Countdowns:
// 01.01.2027 um 00:00 Uhr deutscher Zeit
const startDate = new Date(
    "2026-08-23T00:00:00+02:00"
    //"2027-01-01T00:00:00+01:00"
);

// Ende des Countdowns:
// 21.01.2027 um 00:01 Uhr deutscher Zeit
const endDate = new Date(
    "2027-01-21T00:01:00+01:00"
);


// ==========================================
// HTML-Elemente
// ==========================================

const beforeStart =
    document.getElementById("before-start");

const countdownContainer =
    document.getElementById("countdown-container");

const afterEnd =
    document.getElementById("after-end");

const daysElement =
    document.getElementById("days");

const hoursElement =
    document.getElementById("hours");

const minutesElement =
    document.getElementById("minutes");

const secondsElement =
    document.getElementById("seconds");


// ==========================================
// Countdown aktualisieren
// ==========================================

function updateCountdown() {

    const now = new Date();


    // ------------------------------------------
    // Noch nicht gestartet
    // ------------------------------------------

    if (now < startDate) {

        beforeStart.style.display = "block";

        countdownContainer.style.display = "none";

        afterEnd.style.display = "none";

        return;
    }


    // ------------------------------------------
    // Countdown beendet
    // ------------------------------------------

    if (now >= endDate) {

        beforeStart.style.display = "none";

        countdownContainer.style.display = "none";

        afterEnd.style.display = "block";

        return;
    }


    // ------------------------------------------
    // Countdown läuft
    // ------------------------------------------

    beforeStart.style.display = "none";

    countdownContainer.style.display = "block";

    afterEnd.style.display = "none";


    // Verbleibende Zeit berechnen

    const difference =
        endDate.getTime() - now.getTime();


    // Tage

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );


    // Stunden

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );


    // Minuten

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );


    // Sekunden

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    // Werte auf der Webseite anzeigen

    daysElement.textContent =
        String(days).padStart(2, "0");

    hoursElement.textContent =
        String(hours).padStart(2, "0");

    minutesElement.textContent =
        String(minutes).padStart(2, "0");

    secondsElement.textContent =
        String(seconds).padStart(2, "0");
}


// ==========================================
// Countdown starten
// ==========================================

updateCountdown();


// Jede Sekunde aktualisieren

setInterval(updateCountdown, 1000);