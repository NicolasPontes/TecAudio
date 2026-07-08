// EVENTS_DATA — edite esta lista para adicionar novos eventos ao portfólio.
// "photo" pode ser uma URL de imagem real (ex: "assets/fotos/evento1.jpg") — se deixar vazio,
// o card mostra um ícone técnico no lugar da foto.
const eventsData = [
  { title:"Casamento Ana & Rafael", type:"Casamento", location:"Sorocaba/SP", photo:"", description:"Sonorização de cerimônia ao ar livre e festa com line array duplo e IEM para banda ao vivo." },
  { title:"Formatura Medicina UNISO", type:"Formatura", location:"Sorocaba/SP", photo:"", description:"PA completo para 1.200 pessoas, microfonia de palco e transmissão de áudio para telão." },
  { title:"Congresso Regional de Saúde", type:"Corporativo", location:"Sorocaba/SP", photo:"", description:"Mesa digital, tradução simultânea e sonorização para 3 salas simultâneas de palestras." },
  { title:"Festival de Inverno", type:"Show", location:"Votorantim/SP", photo:"", description:"Estrutura de palco, line array de longo alcance e monitoração para 4 bandas no mesmo palco." },
  { title:"Aniversário de 15 anos", type:"Festa", location:"Itu/SP", photo:"", description:"Iluminação cênica, pista de dança e sonorização ambiente com DJ convidado." },
  { title:"Feira de Negócios", type:"Corporativo", location:"Sorocaba/SP", photo:"", description:"Sistema de som distribuído para stands e palco principal com locução ao vivo." },
];

const categories = ["Todos", ...new Set(eventsData.map(e => e.type))];
const filtersEl = document.getElementById("filters");
const gridEl = document.getElementById("eventsGrid");
let active = "Todos";

const cardIcon = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none"><rect x="4" y="8" width="7" height="8" stroke="currentColor" stroke-width="1.4"/><path d="M11 8L18 3V21L11 16" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`;

function renderFilters(){
  filtersEl.innerHTML = categories.map(c =>
    `<button class="filter-btn ${c===active?'active':''}" data-cat="${c}">${c}</button>`
  ).join("");
  filtersEl.querySelectorAll(".filter-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{ active = btn.dataset.cat; renderFilters(); renderEvents(); });
  });
}

function renderEvents(){
  const list = active==="Todos" ? eventsData : eventsData.filter(e=>e.type===active);
  gridEl.innerHTML = list.map(e => `
    <article class="event-card">
      <div class="event-photo">
        <span class="tag">${e.type}</span>
        ${e.photo ? `<img src="${e.photo}" alt="${e.title}">` : cardIcon}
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


// ===== LÓGICA DO CARROSSEL AUTOMÁTICO DE DEPOIMENTOS =====
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('prevQuote');
const nextBtn = document.getElementById('nextQuote');
let currentSlide = 0;
let carouselTimer;

function showSlide(index) {
  // Esconde o slide atual retirando a classe active
  slides[currentSlide].classList.remove('active');
  // Calcula o próximo índice de forma circular (recomeça no 0 se estourar o limite)
  currentSlide = (index + slides.length) % slides.length;
  // Mostra o novo slide adicionando a classe active
  slides[currentSlide].classList.add('active');
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function resetTimer() {
  clearInterval(carouselTimer);
  // Define o tempo de troca automática (5000ms = 5 segundos)
  carouselTimer = setInterval(nextSlide, 5000); 
}

// Inicializa o carrossel apenas se existirem slides na página
if (slides.length > 0) {
  resetTimer();

  // Atribui os eventos de clique nos botões manuais
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetTimer(); // Reinicia o contador para evitar que mude logo em seguida
    });

    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetTimer(); // Reinicia o contador
    });
  }
}