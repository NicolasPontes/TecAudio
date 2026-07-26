// =====================
// EVENTOS
// =====================
const eventsData = [
    { title: "Festa de Casamento", type: "Casamento", location: "Sorocaba/SP", photo: "./assets/imgs/Casamentos.jpeg", description: "Sonorização para festa com line array duplo e IEM para banda ao vivo." },
    { title: "Cerimônia ao Ar Livre", type: "Casamento", location: "Sorocaba/SP", photo: "./assets/imgs/Cerimonia.jpeg", description: "Sonorização para cerimônia ao ar livre." },
    { title: "Eventos Religiosos", type: "Corporativo", location: "Sorocaba/SP", photo: "./assets/imgs/Eventos Religiosos.jpeg", description: "Mesa digital, sonorização para 1000 pessoas e transmissão de áudio para internet." },
    { title: "Evento Lançamento Marca Purissima", type: "Corporativo", location: "São Paulo/SP", photo: "./assets/imgs/Corporativo.jpeg", description: "Sistema de som para evento de lançamento da marca Puríssima." },
    { title: "Projetos e Instalações", type: "Projetos", location: "Votorantim/SP", photo: "./assets/imgs/Projeto e instalacoes.jpeg", description: "Projeto e instalação de igreja em Votorantim/SP." },
    { title: "Festa Junina Uirapuru", type: "Corporativo", location: "Sorocaba/SP", photo: "./assets/imgs/Festa Juninda Uirapuru.jpeg", description: "Sistema de som distribuído para festa junina do Uirapuru." },
];

document.addEventListener("DOMContentLoaded", () => {

    // =====================
    // FILTROS
    // =====================

    const categories = ["Todos", ...new Set(eventsData.map(e => e.type))];

    const filtersEl = document.getElementById("filters");
    const gridEl = document.getElementById("eventsGrid");

    let active = "Todos";

    const cardIcon = `
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
        <rect x="4" y="8" width="7" height="8" stroke="currentColor" stroke-width="1.4"/>
        <path d="M11 8L18 3V21L11 16" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
    </svg>`;

    function renderFilters() {

        filtersEl.innerHTML = categories.map(c => `
            <button class="filter-btn ${c === active ? "active" : ""}" data-cat="${c}">
                ${c}
            </button>
        `).join("");

        document.querySelectorAll(".filter-btn").forEach(btn => {

            btn.addEventListener("click", () => {

                active = btn.dataset.cat;

                renderFilters();
                renderEvents();

            });

        });

    }

    function renderEvents() {

        const list = active === "Todos"
            ? eventsData
            : eventsData.filter(e => e.type === active);

        gridEl.innerHTML = list.map(e => `

            <article class="event-card">

                <div class="event-photo">

                    <span class="tag">${e.type}</span>

                    ${e.photo
                ? `<img src="${e.photo}" alt="${e.title}">`
                : cardIcon}

                </div>

                <div class="event-body">

                    <h3>${e.title}</h3>

                    <div class="event-meta">${e.location}</div>

                    <p>${e.description}</p>

                </div>

            </article>

        `).join("");

    }

    renderFilters();
    renderEvents();

    // =====================
    // CARROSSEL
    // =====================

    const slides = document.querySelectorAll(".carousel-slide");
    const prevBtn = document.getElementById("prevQuote");
    const nextBtn = document.getElementById("nextQuote");

    let currentSlide = 0;
    let carouselTimer;

    function showSlide(index) {

        slides[currentSlide].classList.remove("active");

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");

    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function resetTimer() {

        clearInterval(carouselTimer);

        carouselTimer = setInterval(nextSlide, 5000);

    }

    if (slides.length > 0) {

        resetTimer();

        prevBtn?.addEventListener("click", () => {

            prevSlide();

            resetTimer();

        });

        nextBtn?.addEventListener("click", () => {

            nextSlide();

            resetTimer();

        });

    }
    // =====================
    // FORMULÁRIO WHATSAPP
    // =====================

    const form = document.querySelector(".contact-form");

    if (form) {

        form.addEventListener("submit", (e) => {

            e.preventDefault();

            const inputs = form.querySelectorAll("input");
            const textarea = form.querySelector("textarea");

            const nome = inputs[0].value;
            const evento = inputs[1].value;
            const mensagem = textarea.value;

            const texto = `Olá! Meu nome é ${nome}.

    Gostaria de solicitar um orçamento.

    Evento:
    ${evento}

    Descrição:
    ${mensagem}`;

            const numero = "5515997757598"; // coloque o número da TecAudio

            window.open(
                `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`,
                "_blank"
            );

        });

    }
});