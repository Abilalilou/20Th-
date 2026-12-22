// ==============================
// NAVIGATION ENTRE LES PAGES
// ==============================

const pages = document.querySelectorAll(".page");

function showPage(pageId) {

    const currentPage = document.querySelector(".active-page");
    const nextPage = document.getElementById(pageId);

    if (!nextPage || currentPage === nextPage) {
        return;
    }

    createLilies();

    currentPage.classList.remove("active-page");

    setTimeout(() => {

        nextPage.classList.add("active-page");

        nextPage.scrollTop = 0;

    }, 300);
}


// Tous les boutons qui changent de page

document.querySelectorAll("[data-next]").forEach(button => {

    button.addEventListener("click", () => {

        const nextPage = button.dataset.next;

        showPage(nextPage);

    });

});


// ==============================
// LYS FLOTTANTS
// ==============================

function createLilies() {

    const container = document.getElementById("floatingLilies");

    container.innerHTML = "";

    for (let i = 0; i < 12; i++) {

        const lily = document.createElement("div");

        lily.classList.add("lily");

        lily.textContent = "✿";

        lily.style.left =
            Math.random() * 100 + "%";

        lily.style.animationDelay =
            Math.random() * 0.8 + "s";

        lily.style.fontSize =
            15 + Math.random() * 25 + "px";

        container.appendChild(lily);

    }

    setTimeout(() => {

        container.innerHTML = "";

    }, 4000);
}


// ==============================
// MUSIQUE
// ==============================

const musicButton =
    document.getElementById("musicButton");

const musicPlayer =
    document.getElementById("musicPlayer");

let musicPlaying = false;

musicButton.addEventListener("click", function () {

    if (!musicPlaying) {

        musicPlayer.play()
            .then(() => {

                musicPlaying = true;

                musicButton.textContent =
                    "❚❚ Pause";

            })
            .catch(error => {

                console.log(
                    "Impossible de lire la musique :",
                    error
                );

            });

    } else {

        musicPlayer.pause();

        musicPlaying = false;

        musicButton.textContent =
            "▶ Écouter";

    }

});



// ==============================
// LETTRE
// ==============================

const envelope =
    document.getElementById("envelope");

const letterContent =
    document.getElementById("letterContent");

const letterContinue =
    document.getElementById("letterContinue");


envelope.addEventListener("click", function () {

    letterContent.style.display = "block";

    envelope.style.display = "none";

    letterContent.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ==============================
// FIN DU SITE
// ==============================

letterContinue.addEventListener("click", function () {
    showPage("page-final");
});
