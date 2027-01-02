
// ==========================================
// EINSTELLUNGEN
// ==========================================

const CONFIG = {

    // Überraschungsbild
    surpriseDelayMs: 4000,
    surpriseDurationMs: 1000,

    // Hier alle zusätzlichen Bilder eintragen
    // Das Überraschungsbild NICHT hier eintragen!
    images: [
        "images/yasin1.JPEG",
        "images/yasin2.jpeg",
        "images/yasin3.jpeg",
        "images/yasin4.jpeg",
        "images/yasin5.jpeg",
        "images/yasin6.jpeg",
        "images/yasin7.jpeg",
        "images/yasin8.jpeg",
        "images/yasin9.jpeg",
        "images/yasin10.jpeg",
        "images/yasin11.jpeg",
        "images/yasin13.jpeg",
        "images/yasin14.jpeg",
        "images/yasin12.jpeg",
        "images/yasin15.jpeg",
        "images/yasin16.jpeg",
        "images/yasin17.jpeg",
        "images/yasin18.jpeg",
        "images/yasin19.jpeg",
        "images/yasin20.jpeg"
    ],

    letztesBild: "images/yasin ganz alt.png",

    // Anzeigedauer
    fadeInMs: 1000,
    visibleMs: 10000,
    fadeOutMs: 1000,

    // Abstand zwischen neuen Bildern
    spawnIntervalMs: 1000,

    // Maximale Anzahl gleichzeitig aktiver Bilder
    maxImages: 12,

    // Maximale Drehung in Grad
    maxRotation: 35,

    // Maximale Bildgröße
    maxImageWidth: 180,

    // Mindestabstand zum Bildschirmrand
    screenMargin: 20,

    // Sicherheitsabstand zum Countdown
    countdownMargin: 20,

    // Mindestabstand zwischen den Bildern
    imageSpacing: 60,
};

// ==========================================
// BUTTON UND SOUND
// ==========================================

const myButtons = document.querySelectorAll(".sound-button");

const surpriseSound = document.getElementById("final-countdown");
const finalSound = document.getElementById("final-sound");

const finalPrank = document.getElementById("final-prank");

let countdownFinished = false;

myButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (countdownFinished) {

            // Finales Bild anzeigen
            finalPrank.style.display = "flex";

            // Finalen Sound abspielen
            finalSound.currentTime = 0;

            finalSound.play().catch(error => {
                console.error("Finaler Sound:", error);
            });

        } else {

            // Bisherigen Sound abspielen
            surpriseSound.currentTime = 0;

            surpriseSound.play().catch(error => {
                console.error("Countdown-Sound:", error);
            });

        }

    });

});


// ==========================================
// COUNTDOWN-EINSTELLUNGEN
// ==========================================

const startDate = new Date(
    "2026-08-23T00:00:00+02:00"
);

const endDate = new Date(
    "2027-01-21T00:01:00+01:00"
);


// ==========================================
// HTML-ELEMENTE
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

const surpriseImage =
    document.getElementById("surprise-image");

const backgroundImages =
    document.getElementById("background-images");

backgroundImages.style.setProperty(
"--max-image-width",
`${CONFIG.maxImageWidth}px`
);

// ==========================================
// HINTERGRUNDBILDER STOPPEN
// ==========================================

let backgroundImagesStopped = false;

function stopBackgroundImages() {

    if (backgroundImagesStopped) return;

    backgroundImagesStopped = true;

    // Alle aktuell sichtbaren Bilder entfernen
    backgroundImages.replaceChildren();

}

// ==========================================
// COUNTDOWN AKTUALISIEREN
// ==========================================

function updateCountdown() {

    const now = new Date();

    if (now < startDate) {

        beforeStart.style.display = "block";
        countdownContainer.style.display = "none";
        afterEnd.style.display = "none";

        return;
    }

    if (now >= endDate) {

        countdownFinished = true;

        // Hintergrundbilder stoppen
        stopBackgroundImages();

        // Countdown ausblenden
        beforeStart.style.display = "none";
        countdownContainer.style.display = "none";

        // Finalen Button anzeigen
        afterEnd.style.display = "block";

        return;
    }

    beforeStart.style.display = "none";
    countdownContainer.style.display = "block";
    afterEnd.style.display = "none";

    const difference =
        endDate.getTime() - now.getTime();

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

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
// HILFSFUNKTIONEN
// ==========================================

function sleep(ms) {

    return new Promise(resolve =>
        setTimeout(resolve, ms)
    );
}

function randomBetween(min, max) {

    return Math.random() * (max - min) + min;
}


// ==========================================
// ZUFÄLLIGE BILDREIHENFOLGE
// ==========================================

let imageBag = [];

let lastImage = null;


function getNextImage() {

    // Wenn alle Bilder verwendet wurden:
    // Neue zufällige Reihenfolge erstellen

    if (imageBag.length === 0) {

        imageBag = [...CONFIG.images];

        // Fisher-Yates Shuffle

        for (let i = imageBag.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [imageBag[i], imageBag[j]] =
                [imageBag[j], imageBag[i]];
        }

        // Verhindern, dass dasselbe Bild
        // direkt am Übergang erneut erscheint

        if (
            imageBag.length > 1 &&
            imageBag[imageBag.length - 1] === lastImage
        ) {

            [imageBag[0], imageBag[imageBag.length - 1]] =
                [imageBag[imageBag.length - 1], imageBag[0]];
        }
    }

    const nextImage = imageBag.pop();

    lastImage = nextImage;

    return nextImage;
}


// ==========================================
// ÜBERGÄNGE ZENTRAL STEUERN
// ==========================================

// Alle Ein- und Ausblendungen laufen
// nacheinander über diese Warteschlange.

let transitionQueue = Promise.resolve();


function runTransition(callback) {

    const transition = transitionQueue.then(callback);

    transitionQueue = transition.catch(error => {
        console.error("Fehler beim Bildübergang:", error);
    });

    return transition;
}


// ==========================================
// ZUFÄLLIGE POSITION UND DREHUNG
// ==========================================

function positionImage(image) {

    const rect = image.getBoundingClientRect();

    const rotation = randomBetween(
        -CONFIG.maxRotation,
        CONFIG.maxRotation
    );

    const radians = Math.abs(rotation) * Math.PI / 180;

    // Größe des gedrehten Bildes berücksichtigen

    const rotatedWidth =
        rect.width * Math.cos(radians) +
        rect.height * Math.sin(radians);

    const rotatedHeight =
        rect.width * Math.sin(radians) +
        rect.height * Math.cos(radians);

    const halfWidth = rotatedWidth / 2;
    const halfHeight = rotatedHeight / 2;

    const minX = CONFIG.screenMargin + halfWidth;
    const maxX = window.innerWidth - CONFIG.screenMargin - halfWidth;

    const minY = CONFIG.screenMargin + halfHeight;
    const maxY = window.innerHeight - CONFIG.screenMargin - halfHeight;

    // Countdown-Bereich ermitteln

    const timerRect =
        countdownContainer.getBoundingClientRect();

    const hasVisibleTimer =
        timerRect.width > 0 && timerRect.height > 0;

    // Sicherheitsbereich um den Countdown erweitern

    const safeRect = {
        left: timerRect.left - CONFIG.countdownMargin,
        right: timerRect.right + CONFIG.countdownMargin,
        top: timerRect.top - CONFIG.countdownMargin,
        bottom: timerRect.bottom + CONFIG.countdownMargin
    };

    let selectedX = window.innerWidth / 2;
    let selectedY = window.innerHeight / 2;

    // Bis zu 150 Positionen ausprobieren

    for (let i = 0; i < 150; i++) {

        const x = randomBetween(
            Math.min(minX, maxX),
            Math.max(minX, maxX)
        );

        const y = randomBetween(
            Math.min(minY, maxY),
            Math.max(minY, maxY)
        );

        const imageBounds = {
            left: x - halfWidth,
            right: x + halfWidth,
            top: y - halfHeight,
            bottom: y + halfHeight
        };

        // Prüfen, ob das Bild den Countdown überlappt

        const overlapsTimer =
            hasVisibleTimer &&
            imageBounds.left < safeRect.right &&
            imageBounds.right > safeRect.left &&
            imageBounds.top < safeRect.bottom &&
            imageBounds.bottom > safeRect.top;


        selectedX = x;
        selectedY = y;

        if (!overlapsTimer) {
            break;
        }
    }

    image.style.position = "fixed";

    image.style.left = `${selectedX}px`;
    image.style.top = `${selectedY}px`;

    image.style.transform =
        `translate(-50%, -50%) rotate(${rotation}deg)`;
}


// ==========================================
// EINZELNES BILD ANZEIGEN
// ==========================================

let activeImages = 0;


async function displayBackgroundImage(src) {

    const image = new Image();

    image.className = "background-image";

    image.alt = "";

    image.src = src;

    try {

        // Bild vollständig laden, bevor es erscheint

        await image.decode();
        if (backgroundImagesStopped) return;

        // --------------------------------------
        // EINBLENDEN
        // --------------------------------------

        await runTransition(async () => {

        if (backgroundImagesStopped) return;

        backgroundImages.appendChild(image);

            positionImage(image);
            
            image.style.setProperty(
                "--fade-duration",
                `${CONFIG.fadeInMs}ms`
            );

            image.classList.add("visible");

            await sleep(CONFIG.fadeInMs);

        });


        // --------------------------------------
        // SICHTBAR BLEIBEN
        // --------------------------------------

        await sleep(CONFIG.visibleMs);

        if (backgroundImagesStopped) return;


        // --------------------------------------
        // AUSBLENDEN
        // --------------------------------------

        await runTransition(async () => {

            if (backgroundImagesStopped) return;

            image.style.setProperty(
                "--fade-duration",
                `${CONFIG.fadeOutMs}ms`
            );

            image.classList.remove("visible");

            await sleep(CONFIG.fadeOutMs);

        });

    }
    finally {

        // Bild vollständig entfernen

        image.remove();

        activeImages--;

    }
}


// ==========================================
// BILDSEQUENZ STARTEN
// ==========================================

async function startBackgroundImages() {

    // Nach Countdown-Ende keine Bilder mehr starten
    if (backgroundImagesStopped) return;

    if (CONFIG.images.length === 0) {
        return;
    }

    while (!backgroundImagesStopped) {

        // Warten, bis wieder ein Platz frei ist
        while (
            activeImages >= CONFIG.maxImages &&
            !backgroundImagesStopped
        ) {
            await sleep(100);
        }

        // Prüfen, ob die Bildsequenz beendet wurde
        if (backgroundImagesStopped) break;

        const nextImage = getNextImage();

        activeImages++;

        displayBackgroundImage(nextImage).catch(error => {

            console.error(
                "Bild konnte nicht angezeigt werden:",
                error
            );

        });

        await sleep(CONFIG.spawnIntervalMs);

    }
}


// ==========================================
// ÜBERRASCHUNGSBILD
// ==========================================

// Bild an den Body hängen

document.body.appendChild(surpriseImage);

// Animationsdauer aus den Einstellungen übernehmen

surpriseImage.style.setProperty(
    "--surprise-duration",
    `${CONFIG.surpriseDurationMs}ms`
);


// Nach genau 4 Sekunden starten

setTimeout(() => {

    surpriseImage.classList.remove("show");

    void surpriseImage.offsetWidth;

    surpriseImage.style.display = "block";

    surpriseImage.classList.add("show");


    // Nach vollständiger Animation ausblenden

    setTimeout(() => {

        surpriseImage.style.display = "none";

        surpriseImage.classList.remove("show");


        // Erst jetzt zusätzliche Bilder starten

        startBackgroundImages();

    }, CONFIG.surpriseDurationMs);

}, CONFIG.surpriseDelayMs);


// ==========================================
// COUNTDOWN STARTEN
// ==========================================

updateCountdown();

setInterval(updateCountdown, 1000);
