/* =========================================================
   MINISTÉRIO ATALAIA — EXCLUSIVIDADES DE JESUS
   JavaScript principal
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ---------- ACCORDIONS ---------- */

    const accordions = document.querySelectorAll("details");

    // Fecha accordions irmãos quando um é aberto.
    accordions.forEach((accordion) => {

        accordion.addEventListener("toggle", () => {

            if (!accordion.open) return;

            const parent = accordion.parentElement;

            if (!parent) return;

            const siblings = Array.from(parent.children).filter((element) => {
                return element.tagName === "DETAILS" &&
                       element !== accordion;
            });

            siblings.forEach((sibling) => {
                sibling.open = false;
            });

        });

    });


    /* ---------- NAVEGAÇÃO INTERNA ---------- */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            // Abre os accordions que contêm o destino.
            let parent = target.parentElement;

            while (parent) {
                if (parent.tagName === "DETAILS") {
                    parent.open = true;
                }

                parent = parent.parentElement;
            }

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* ---------- PLAYER DE ÁUDIO ---------- */

    const audioPlayers = document.querySelectorAll("audio");

    // Evita que vários áudios sejam reproduzidos simultaneamente.
    audioPlayers.forEach((player) => {

        player.addEventListener("play", () => {

            audioPlayers.forEach((otherPlayer) => {

                if (otherPlayer !== player) {
                    otherPlayer.pause();
                }

            });

        });

    });


    /* ---------- FLIPBOOK ---------- */

    const flipbookFrames = document.querySelectorAll(
        ".flipbook-resource iframe"
    );

    flipbookFrames.forEach((frame) => {

        frame.setAttribute("loading", "lazy");

        frame.setAttribute("allowfullscreen", "");

        frame.setAttribute("title", "Flipbook da mensagem");

    });


    /* ---------- QUESTIONÁRIOS ---------- */

    document.querySelectorAll(".quiz-resource a").forEach((link) => {

        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");

    });


    /* ---------- SLIDES ---------- */

    document.querySelectorAll(".slides-resource a").forEach((link) => {

        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");

    });


    /* ---------- INDICADOR DE ACCORDION ABERTO ---------- */

    accordions.forEach((accordion) => {

        const summary = accordion.querySelector(":scope > summary");

        if (!summary) return;

        const updateState = () => {
            summary.setAttribute(
                "aria-expanded",
                accordion.open ? "true" : "false"
            );
        };

        updateState();

        accordion.addEventListener("toggle", updateState);

    });


    /* ---------- ANIMAÇÃO SUAVE DOS RECURSOS ---------- */

    const resourceCards = document.querySelectorAll(".resource");

    resourceCards.forEach((resource) => {

        resource.style.transition = "opacity 0.3s ease";

    });


    /* ---------- ANO AUTOMÁTICO NO RODAPÉ ---------- */

    const yearElement = document.querySelector("[data-current-year]");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ---------- BUSCA DE CONTEÚDO ---------- */

    const searchInput = document.querySelector("#search-content");

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const searchTerm = searchInput.value
                .trim()
                .toLocaleLowerCase("pt-BR");

            const allDetails = document.querySelectorAll("details");

            allDetails.forEach((item) => {

                const content = item.textContent
                    .toLocaleLowerCase("pt-BR");

                const matches = content.includes(searchTerm);

                item.hidden = searchTerm !== "" && !matches;

                // Mantém visíveis os pais de itens encontrados.
                if (matches && searchTerm !== "") {

                    let parent = item.parentElement;

                    while (parent) {

                        if (parent.tagName === "DETAILS") {
                            parent.hidden = false;
                            parent.open = true;
                        }

                        parent = parent.parentElement;
                    }

                }

            });

        });

    }


    /* ---------- BOTÃO LIMPAR BUSCA ---------- */

    const clearSearch = document.querySelector("#clear-search");

    if (clearSearch && searchInput) {

        clearSearch.addEventListener("click", () => {

            searchInput.value = "";
            searchInput.dispatchEvent(new Event("input"));

            document.querySelectorAll("details").forEach((item) => {
                item.hidden = false;
            });

        });

    }


    /* ---------- ABRIR E FECHAR TODOS ---------- */

    const openAllButton = document.querySelector("#open-all");

    if (openAllButton) {

        openAllButton.addEventListener("click", () => {

            document.querySelectorAll("details").forEach((item) => {
                item.open = true;
            });

        });

    }


    const closeAllButton = document.querySelector("#close-all");

    if (closeAllButton) {

        closeAllButton.addEventListener("click", () => {

            document.querySelectorAll("details").forEach((item) => {
                item.open = false;
            });

        });

    }


    /* ---------- FINALIZAÇÃO ---------- */

    console.log(
        "Ministério Atalaia — Página de Exclusividades de Jesus carregada."
    );

});