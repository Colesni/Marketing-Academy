// ============================================================
// DATELE CURSURILOR (Baza de date locală)
// ============================================================
const coursesData = [
  {
    id: "c1",
    title: "Secretele Google Ads de la Zero la Expert",
    category: "Ads",
    class: "ads",
    level: "Nivel Începător",
    levelClass: "nivel-incepator",
    shortDesc: "Învață cum să creezi campanii PPC profitabile, să configurezi bugete corect și să atragi clienți ideali.",
    longDesc: "Acest curs practic te ghidează prin interfața Google Ads. Vei stăpâni potrivirile cuvintelor cheie, structura campaniilor search și strategiile de licitare automate.",
    lessons: ["Introducere în rețeaua Search", "Alegerea cuvintelor cheie strategice", "Configurarea bugetului și licitarea", "Analiza rezultatelor în Google Analytics"]
  },
  {
    id: "c2",
    title: "Strategii Avansate de Social Media Growth",
    category: "Social Media",
    class: "social",
    level: "Nivel Mediu",
    levelClass: "nivel-mediu",
    shortDesc: "Stăpânește algoritmii Instagram, TikTok și Facebook pentru a construi o comunitate organică activă.",
    longDesc: "Descoperă secretele conținutului de tip short-form video, programarea calendarului editorial și interpretarea metricilor pentru a genera engagement exploziv.",
    lessons: ["Descifrarea algoritmilor în 2024", "Crearea pilonilor de conținut viral", "Planificare și automatizare postări", "Strategii de monetizare directă"]
  },
  {
    id: "c3",
    title: "Brand Identity & Design Thinking",
    category: "Branding",
    class: "branding",
    level: "Nivel Avansat",
    levelClass: "nivel-avansat",
    shortDesc: "Poziționează-ți afacerea pe piață printr-o identitate vizuală unică și strategii solide de storytelling.",
    longDesc: "Înțelege psihologia culorilor, arhitectura unui brand modern și cum să creezi ghiduri de brand memorabile care inspiră încredere consumatorilor.",
    lessons: ["Elementele esențiale ale unui Brand Book", "Psihologia consumatorului modern", "Storytelling vizual pe canale digitale", "Poziționarea premium în piață"]
  },
  {
    id: "c4",
    title: "E-mail Marketing Clasic și Automatizat",
    category: "Email",
    class: "email",
    level: "Nivel Începător",
    levelClass: "nivel-incepator",
    shortDesc: "Construiește liste de abonați curate și generează vânzări repetitive prin campanii automate de e-mail.",
    longDesc: "Învață să lucrezi cu platforme moderne, să creezi newslettere atractive și să pui la punct fluxuri automate de bun venit sau coș abandonat.",
    lessons: ["Atragerea primilor 1000 de abonați", "Segmentarea listelor de clienți", "Scrierea de titluri cu rată mare de deschidere", "Fluxuri de automatizare fundamentale"]
  },
  {
    id: "c5",
    title: "SEO Tehnic și Optimizare On-Page",
    category: "SEO",
    class: "seo",
    level: "Nivel Avansat",
    levelClass: "nivel-avansat",
    shortDesc: "Adu site-ul tău pe prima poziție în Google fără să plătești bugete enorme pe reclame.",
    longDesc: "Înțelege ce înseamnă Core Web Vitals, cum se realizează un audit SEO complet și cum să optimizezi tehnic și structural orice pagină web.",
    lessons: ["Link Building și autoritatea domeniului", "Cercetarea cuvintelor cheie cu intenție comercială", "Optimizarea vitezei de încărcare", "Corectarea erorilor de indexare"]
  },
  {
    id: "c6",
    title: "Copywriting de Impact pentru Conversii",
    category: "Content",
    class: "content",
    level: "Nivel Mediu",
    levelClass: "nivel-mediu",
    shortDesc: "Arta de a convinge prin cuvinte. Scrie texte pentru landing page-uri care transformă vizitatorii în clienți.",
    longDesc: "Descoperă formule clasice de copywriting (AIDA, PAS) și învață cum să scrii hook-uri puternice, descrieri irezistibile și call-to-action-uri eficiente.",
    lessons: ["Formula AIDA aplicată în vânzări", "Identificarea punctelor dureroase (Pain Points)", "Redactarea paginilor de vânzare", "Tehnici de editare pentru claritate rapidă"]
  }
];

// ============================================================
// INITIALIZARE GLOBALA LA ÎNCĂRCAREA PAGINII
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  updateFavBadge();

  // Execută acțiuni specifice în funcție de ce pagină este deschisă
  if (document.getElementById("courses-grid")) {
    initMainPage();
  }
  
  if (document.getElementById("fav-container")) {
    renderFavoritesPage();
  }

  if (document.getElementById("contact-form")) {
    initContactForm();
  }
});

// ============================================================
// LOGICA PAGINII PRINCIPALE (INDEX.HTML)
// ============================================================
function initMainPage() {
  renderCourses("all");

  // Ascultă click-urile pe butoanele de filtrare
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      filterButtons.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      
      const filterValue = e.target.getAttribute("data-filter");
      renderCourses(filterValue);
    });
  });
}

// Redare dinamică cursuri
function renderCourses(filter) {
  const grid = document.getElementById("courses-grid");
  if (!grid) return;

  const savedFavs = JSON.parse(localStorage.getItem("marketing_favs")) || [];
  const filtered = filter === "all" ? coursesData : coursesData.filter(c => c.category === filter);

  grid.innerHTML = filtered.map(course => {
    const isSaved = savedFavs.some(fav => fav.id === course.id);
    const favClass = isSaved ? "btn-fav saved" : "btn-fav";
    const favHeart = isSaved ? "❤️" : "♡";

    return `
      <div class="course-card">
        <div class="card-color-bar ${course.class}"></div>
        <div class="card-body">
          <div class="card-meta">
            <span class="badge ${course.levelClass}">${course.level}</span>
            <span class="badge">${course.category}</span>
          </div>
          <h3 class="card-title">${course.title}</h3>
          <p class="card-desc-short">${course.shortDesc}</p>
          <div class="card-actions">
            <button class="btn-detalii" onclick="toggleDetails('${course.id}')">Detalii curs</button>
            <button class="${favClass}" onclick="toggleFavorite('${course.id}')">${favHeart}</button>
          </div>
        </div>
        <div class="card-expand" id="expand-${course.id}">
          <div class="card-expand-inner">
            <h4>Ce vei învăța:</h4>
            <p>${course.longDesc}</p>
            <ul class="lectii-list">
              ${course.lessons.map(lesson => `<li>${lesson}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Expandare secțiune detalii
function toggleDetails(id) {
  const panel = document.getElementById(`expand-${id}`);
  if (panel) {
    panel.classList.toggle("open");
  }
}

// Adăugare / Eliminare din Favorite via LocalStorage
function toggleFavorite(id) {
  let savedFavs = JSON.parse(localStorage.getItem("marketing_favs")) || [];
  const course = coursesData.find(c => c.id === id);
  
  const index = savedFavs.findIndex(fav => fav.id === id);
  if (index > -1) {
    savedFavs.splice(index, 1);
  } else if (course) {
    savedFavs.push({ id: course.id, title: course.title, category: course.category });
  }

  localStorage.setItem("marketing_favs", JSON.stringify(savedFavs));
  updateFavBadge();
  
  // Re-randăm cursurile pentru a actualiza starea inimii roșii
  const activeFilter = document.querySelector(".filter-btn.active")?.getAttribute("data-filter") || "all";
  renderCourses(activeFilter);
}

// Actualizare număr favorite în meniul de sus
function updateFavBadge() {
  const badge = document.getElementById("fav-count-badge");
  if (!badge) return;

  const savedFavs = JSON.parse(localStorage.getItem("marketing_favs")) || [];
  if (savedFavs.length > 0) {
    badge.style.display = "inline-block";
    badge.textContent = savedFavs.length;
  } else {
    badge.style.display = "none";
  }
}

// ============================================================
// LOGICA PAGINII DE FAVORITE (FAVORITE.HTML)
// ============================================================
function renderFavoritesPage() {
  const container = document.getElementById("fav-container");
  if (!container) return;

  const savedFavs = JSON.parse(localStorage.getItem("marketing_favs")) || [];

  if (savedFavs.length === 0) {
    container.innerHTML = `
      <div class="fav-empty">
        <span>🤍</span>
        <p>Nu ai salvat niciun curs în favorite încă.<br>Întoarce-te pe pagina principală pentru a adăuga.</p>
        <a href="index.html" class="btn btn-outline" style="margin-top: 16px;">Vezi cursurile</a>
      </div>
    `;
    return;
  }

  let html = '<div class="fav-grid">';
  savedFavs.forEach(course => {
    html += `
      <div class="fav-pill">
        <div>
          <div class="fav-pill-name">${course.title}</div>
          <div class="fav-pill-cat">${course.category}</div>
        </div>
        <button class="fav-remove" onclick="removeFavoriteFromPage('${course.id}')" title="Șterge">✖</button>
      </div>
    `;
  });
  html += '</div>';
  container.innerHTML = html;
}

function removeFavoriteFromPage(id) {
  let savedFavs = JSON.parse(localStorage.getItem("marketing_favs")) || [];
  savedFavs = savedFavs.filter(fav => fav.id !== id);
  localStorage.setItem("marketing_favs", JSON.stringify(savedFavs));
  
  // Reîmprospătează lista direct pe ecran
  renderFavoritesPage();
}

// ============================================================
// COMANDE AUXILIARE (MENIU MOBIL & CONTACT)
// ============================================================
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      navLinks.classList.toggle("open");
    });

    // Închide meniul la click pe un link extern (pentru ecrane mici)
    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });
  }
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById("f-name");
    const emailInput = document.getElementById("f-email");
    const msgInput = document.getElementById("f-message");

    let isValid = true;

    // Validare nume
    if (!nameInput.value.trim()) {
      nameInput.classList.add("error");
      document.getElementById("err-name").classList.add("show");
      isValid = false;
    } else {
      nameInput.classList.remove("error");
      document.getElementById("err-name").classList.remove("show");
    }

    // Validare email simplă
    if (!emailInput.value.includes("@") || !emailInput.value.trim()) {
      emailInput.classList.add("error");
      document.getElementById("err-email").classList.add("show");
      isValid = false;
    } else {
      emailInput.classList.remove("error");
      document.getElementById("err-email").classList.remove("show");
    }

    // Validare mesaj
    if (!msgInput.value.trim()) {
      msgInput.classList.add("error");
      document.getElementById("err-msg").classList.add("show");
      isValid = false;
    } else {
      msgInput.classList.remove("error");
      document.getElementById("err-msg").classList.remove("show");
    }

    if (isValid) {
      document.getElementById("form-success").classList.add("show");
      form.reset();
      setTimeout(() => {
        document.getElementById("form-success").classList.remove("show");
      }, 4000);
    }
  });
}