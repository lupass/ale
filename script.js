
/* =========================================
   CONFIGURACIÓN DE CONTENIDO
========================================= */

/*
    AQUÍ AÑADIRÁS LAS FOTOS Y LOS MENSAJES.

    Las fotos deben estar dentro de la carpeta "fotos".
    Ejemplo: fotos/ale1.jpg
*/

const photos = [
    {
        src: "fotos/ale1.jpg",
        caption: "Un momento para recordar ♡",
        alt: "Recuerdo de Heartopia"
    },
    {
        src: "fotos/ale2.jpg",
        caption: "De esos días bonitos",
        alt: "Amigos en Heartopia"
    },
    {
        src: "fotos/ale3.jpg",
        caption: "Siempre hay una aventura",
        alt: "Aventura en Heartopia"
    },
    {
        src: "fotos/ale4.jpg",
        caption: "Las mejores compañías",
        alt: "Recuerdo con amigos"
    },
    {
        src: "fotos/ale5.jpg",
        caption: "Un poquito de caos",
        alt: "Momento divertido"
    },
    {
        src: "fotos/ale6.jpg",
        caption: "Y muchos más por venir ✿",
        alt: "Recuerdo especial"
    },
    {
        src: "fotos/ale7.jpg",
        caption: "Este día fue genial",
        alt: "Recuerdo divertido"
    },
    {
        src: "fotos/ale8.jpg",
        caption: "Siempre haciendo locuras",
        alt: "Recuerdo especial"
    }
];


/*
    MENSAJES DE LOS AMIGOS.

    Puedes añadir tantos como quieras.
    Cada mensaje tiene un texto y un autor.
*/

const messages = [
    {
        author: "Nan",
        text: "¡Feliz cumpleaños, Ale! Espero que sigamos compartiendo muchísimos momentos divertidos y aventuras juntas. 💗"
    },
    {
        author: "Lu",
        text: "Gracias por hacer que hasta los momentos más normales sean divertidos. ¡Que tengas un día precioso!"
    },
    {
        author: "María",
        text: "Espero que te lo pases super bien en tu cumple y que sigamos haciendo muchas tonterías y aventuras juntos en Heartopia. ¡Eres la mejor! ♡"
    },
    {
        author: "Dani",
        text: "Feliz cumpleee Ale!! Espero que tengas un día genial y que sigamos riéndonos mucho y haciendo cosas divertidas juntos. Nunca cambies!! "
    },
    {
        author: "Gaby",
        text: "¡Felicidades! Espero que pases un feliz cumpleaños!"
    },
    {
        author: "Neizan",
        text: "¡Muchas felicidadeeeesss!"
    },
    {
        author: "Angie",
        text: "Feliz cumpleaños y que se cumplan todos tus deseos"
    }
];


/* =========================================
   GENERAR GALERÍA
========================================= */

const photoGrid = document.getElementById("photoGrid");

const photoDialog = document.getElementById("photoDialog");
const dialogImage = document.getElementById("dialogImage");
const dialogCaption = document.getElementById("dialogCaption");
const closeDialog = document.getElementById("closeDialog");

photos.forEach((photo, index) => {

    const figure = document.createElement("figure");
    figure.className = "photo-card";

    figure.setAttribute("role", "button");
    figure.setAttribute("tabindex", "0");
    figure.setAttribute("aria-label", `Ver fotografía: ${photo.caption}`);

    const img = document.createElement("img");

    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = "lazy";
    img.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;

    figure.appendChild(img);
    figure.appendChild(caption);

    photoGrid.appendChild(figure);

    // Abrir fotografía
    function openPhoto() {
        dialogImage.src = photo.src;
        dialogImage.alt = photo.alt;
        dialogCaption.textContent = photo.caption;

        if (!photoDialog.open) {
            photoDialog.showModal();
        }
    }

    figure.addEventListener("click", openPhoto);

    figure.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPhoto();
        }
    });

});


/* =========================================
   CERRAR VISOR DE FOTOGRAFÍAS
========================================= */

closeDialog.addEventListener("click", () => {
    photoDialog.close();
});

photoDialog.addEventListener("click", (event) => {

    if (event.target === photoDialog) {
        photoDialog.close();
    }

});

photoDialog.addEventListener("close", () => {
    dialogImage.src = "";
});


/* =========================================
   GENERAR LIBRO DE FIRMAS
========================================= */

const notesGrid = document.getElementById("notesGrid");

messages.forEach((message) => {

    const article = document.createElement("article");
    article.className = "note-card";

    const quote = document.createElement("div");
    quote.className = "note-quote";
    quote.textContent = "“";

    const text = document.createElement("p");
    text.className = "note-text";
    text.textContent = message.text;

    const author = document.createElement("span");
    author.className = "note-author";
    author.textContent = "— " + message.author;

    const decoration = document.createElement("span");
    decoration.className = "note-decoration";
    decoration.textContent = "✧";

    article.appendChild(quote);
    article.appendChild(text);
    article.appendChild(author);
    article.appendChild(decoration);

    notesGrid.appendChild(article);

});


/* =========================================
   MENSAJES ALEATORIOS
========================================= */

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");
const surpriseAuthor = document.getElementById("surpriseAuthor");

let previousMessage = -1;

surpriseButton.addEventListener("click", () => {

    if (messages.length === 0) return;

    let randomIndex;

    // Evitar repetir el mismo mensaje dos veces seguidas
    do {
        randomIndex = Math.floor(Math.random() * messages.length);
    } while (
        messages.length > 1 &&
        randomIndex === previousMessage
    );

    previousMessage = randomIndex;

    const selected = messages[randomIndex];

    surpriseMessage.style.opacity = "0";
    surpriseAuthor.style.opacity = "0";

    setTimeout(() => {

        surpriseMessage.textContent = selected.text;
        surpriseAuthor.textContent = "— " + selected.author;

        surpriseMessage.style.opacity = "1";
        surpriseAuthor.style.opacity = "1";

    }, 250);

});


/* =========================================
   SCROLL DE BIENVENIDA
========================================= */

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", () => {

    document.getElementById("recuerdos").scrollIntoView({
        behavior: "smooth"
    });

});


/* =========================================
   ANIMACIONES AL DESPLAZARSE
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reduceMotion) {

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                obs.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}


/* =========================================
   CELEBRACIÓN DE CUMPLEAÑOS
========================================= */

const birthdayButton = document.getElementById("birthdayButton");

birthdayButton.addEventListener("click", () => {

    // Si el dispositivo tiene activada la reducción de movimiento,
    // evitamos los efectos animados.
    if (reduceMotion) {
        birthdayButton.textContent = "¡FELIZ CUMPLEAÑOS, ALE! ♡";
        return;
    }

    // Confeti mediante canvas-confetti
    if (typeof confetti === "function") {

        const duration = 3500;
        const end = Date.now() + duration;

        const colors = [
            "#e9b9b7",
            "#dcd5e9",
            "#cbd6c0",
            "#f3d9a7",
            "#ffffff"
        ];

        (function frame() {

            confetti({
                particleCount: 4,
                angle: 60,
                spread: 60,
                origin: { x: 0 },
                colors: colors,
                scalar: 0.9
            });

            confetti({
                particleCount: 4,
                angle: 120,
                spread: 60,
                origin: { x: 1 },
                colors: colors,
                scalar: 0.9
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }

        })();

        // Pequeña explosión central
        confetti({
            particleCount: 100,
            spread: 100,
            origin: { y: 0.65 },
            colors: colors,
            startVelocity: 35
        });

    }

    birthdayButton.textContent = "¡TE QUEREMOS, ALE! ♡";

});
