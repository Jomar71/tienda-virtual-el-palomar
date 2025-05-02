document.addEventListener("DOMContentLoaded", () => {
  // --- Selectores ---
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const mainCardsSection = document.getElementById("main-product-cards");
const categorySections = document.querySelectorAll(".category-section");
const showCategoryButtons = document.querySelectorAll(".show-category-btn");
const backButtons = document.querySelectorAll(".btn-back");

  // --- Menú Móvil ---
if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("is-active");
    const isActive = mainNav.classList.contains("is-active");
    menuToggle.textContent = isActive ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isActive.toString());
    });
} else {
    console.error("No se encontraron los elementos .menu-toggle o .main-nav");
}

  // --- Lógica para Mostrar/Ocultar Categorías ---

  // Función para mostrar una sección específica y ocultar las demás
function showSection(targetId) {
    // Ocultar sección principal de tarjetas
    if (mainCardsSection) {
    mainCardsSection.classList.add("hidden");
    }
    // Ocultar todas las secciones de categoría
    categorySections.forEach((section) => {
    section.classList.add("hidden");
    });
    // Mostrar la sección objetivo
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
    targetSection.classList.remove("hidden");
      window.scrollTo(0, 0); // Opcional: Scroll al inicio de la página
    } else {
    console.warn(`Elemento con id "${targetId}" no encontrado.`);
    }
}

  // Función para mostrar la vista inicial (tarjetas principales)
function showMainCards() {
    // Ocultar todas las secciones de categoría
    categorySections.forEach((section) => {
    section.classList.add("hidden");
    });
    // Mostrar sección principal de tarjetas
    if (mainCardsSection) {
    mainCardsSection.classList.remove("hidden");
      window.scrollTo(0, 0); // Opcional: Scroll al inicio
    }
}

  // Event Listeners para botones "Ver más"
showCategoryButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = button.getAttribute("data-target");
    if (targetId) {
        showSection(targetId);
    }
    });
});

  // Event Listeners para botones "Volver"
backButtons.forEach((button) => {
    button.addEventListener("click", () => {
    showMainCards();
    });
});

  // --- Desplazamiento Suave (para enlaces internos como subproductos) ---
  // (Se mantiene la lógica anterior, pero ahora solo afectará a enlaces como #subproducto-...)
const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
smoothScrollLinks.forEach((link) => {
    // Evitar aplicar smooth scroll a los enlaces del nav principal si no queremos esa lógica ahí
    if (!link.closest(".main-nav")) {
    link.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId.length > 1 && targetId.startsWith("#")) {
          // Asegurar que es un ID válido
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault(); // Prevenir salto solo si el elemento existe
            targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
            });
            // Cerrar menú móvil si está abierto
            if (mainNav && mainNav.classList.contains("is-active")) {
            mainNav.classList.remove("is-active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            }
        } else {
            console.warn(
            `Elemento con id "${targetId}" no encontrado para smooth scroll.`
            );
        }
        }
    });
    }
});

  // --- Lógica adicional para enlaces del Nav Principal (Opcional) ---
  // Si quieres que los enlaces del nav principal también muestren secciones en lugar de hacer scroll:
const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    if (targetId) {
        showSection(targetId);
        // Cerrar menú móvil si está abierto
        if (mainNav && mainNav.classList.contains("is-active")) {
        mainNav.classList.remove("is-active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        }
    }
    });
});
// --- Lógica de Búsqueda/Filtro ---
  const searchInput = document.querySelector('.search-bar input[type="search"]');
  const productCards = mainCardsSection ? mainCardsSection.querySelectorAll('.card') : []; // Tarjetas de la sección principal

  if (searchInput && productCards.length > 0) {
    searchInput.addEventListener('input', () => {
      const searchTerm = searchInput.value.toLowerCase().trim();

      // Asegurarse de que la sección principal esté visible al buscar
      showMainCards(); // Llama a la función para mostrar la vista principal

      productCards.forEach(card => {
        const cardTitle = card.querySelector('h3')?.textContent.toLowerCase() || '';
        const cardDescription = card.querySelector('p')?.textContent.toLowerCase() || '';
        const isVisible = cardTitle.includes(searchTerm) || cardDescription.includes(searchTerm);

        // Usamos un estilo directo o una clase para ocultar/mostrar
        // Usar una clase es generalmente mejor para la separación de conceptos
        if (isVisible) {
          card.classList.remove('hidden-search');
        } else {
          card.classList.add('hidden-search');
        }
        // Alternativa con estilo directo (menos recomendada):
        // card.style.display = isVisible ? 'flex' : 'none';
      });
    });
  } else {
      if (!searchInput) console.error("Elemento de búsqueda no encontrado.");
      if (productCards.length === 0) console.warn("No se encontraron tarjetas de producto principales para filtrar.");
  }
});
