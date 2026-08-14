document.addEventListener('DOMContentLoaded', () => {
    // 1. Estado global de la aplicación
    let currentLang = localStorage.getItem('site_lang') || 'es';
    let globalData = null;

    // Elementos del DOM
    const langSelector = document.getElementById('lang-selector');
    const carouselContainer = document.getElementById('dynamic-products-carousel');
    const productsGridContainer = document.getElementById('dynamic-products-grid');

    // Elementos del Modal
    const modal = document.getElementById('product-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const closeModalBtn = document.querySelector('.close-modal-btn');

    // 2. Inicializar selector de idioma si existe
    if (langSelector) {
        langSelector.value = currentLang;
        langSelector.addEventListener('change', (e) => {
            currentLang = e.target.value;
            localStorage.setItem('site_lang', currentLang);
            if (globalData) {
                renderAll(globalData);
            }
        });
    }

    // 3. Carga del JSON con Fetch
    function loadContent() {
        const jsonUrl = 'assets/data/products.json';

        fetch(jsonUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Error al cargar JSON (${response.status})`);
                }
                return response.json();
            })
            .then(data => {
                globalData = data;
                renderAll(data);
            })
            .catch(error => {
                console.error('Error i18n/Fetch en productos:', error);
            });
    }

    // 4. Función Maestra de Renderizado
    function renderAll(data) {
        if (data.ui) {
            updateUIStaticTexts(data.ui);
        }
        if (carouselContainer && data.productsCarousel) {
            renderCarousel(data.productsCarousel, carouselContainer);
        }
        if (productsGridContainer && data.productsPageList) {
            renderProductsGrid(data.productsPageList, productsGridContainer);
        }
    }

    // 5. Traducir UI Estática (textos, placeholders)
    function updateUIStaticTexts(ui) {
        document.querySelectorAll('[data-i18n]').forEach(elem => {
            const key = elem.getAttribute('data-i18n');
            if (ui[key] && ui[key][currentLang]) {
                elem.textContent = ui[key][currentLang];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(elem => {
            const key = elem.getAttribute('data-i18n-placeholder');
            if (ui[key] && ui[key][currentLang]) {
                elem.placeholder = ui[key][currentLang];
            }
        });
    }

    // 6. Renderizar Carrusel Dinámico
    function renderCarousel(slides, container) {
        container.innerHTML = '';
        slides.forEach((slide, index) => {
            const slideClass = `slide slide-${index + 1}`;
            const title = slide.title[currentLang] || slide.title['es'];
            const desc = slide.desc[currentLang] || slide.desc['es'];
            const btnText = slide.btnText[currentLang] || slide.btnText['es'];

            const slideHTML = `
                <div class="${slideClass}">
                    <div class="slide-overlay"></div>
                    <div class="slide-content">
                        <h2>${title}</h2>
                        <p>${desc}</p>
                        <a href="${slide.link}" class="cta-button primary-btn banner-cta">${btnText}</a>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', slideHTML);
        });
    }

    // 7. Renderizar Grilla de Productos
    function renderProductsGrid(products, container) {
        container.innerHTML = '';
        products.forEach(item => {
            const title = item.title[currentLang] || item.title['es'];
            const shortDesc = item.shortDesc[currentLang] || item.shortDesc['es'];
            const modalTitleText = item.modalTitle[currentLang] || item.modalTitle['es'];
            const modalDescText = item.modalDesc[currentLang] || item.modalDesc['es'];
            const btnText = currentLang === 'es' ? 'Más Información' : 'More Info';

            const cardHTML = `
                <div class="card-item product-card">
                    <i class="${item.icon} icon-large"></i>
                    <h3>${title}</h3>
                    <p>${shortDesc}</p>
                    <a href="#" class="cta-button secondary-btn open-modal-btn" 
                       data-title="${modalTitleText}"
                       data-img="${item.image}"
                       data-desc="${modalDescText}">
                       ${btnText}
                    </a>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', cardHTML);
        });

        bindModalEvents();
    }

    // 8. Eventos e Interacción del Modal
    function bindModalEvents() {
        const modalButtons = document.querySelectorAll('.open-modal-btn');

        modalButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const title = btn.getAttribute('data-title');
                const img = btn.getAttribute('data-img');
                const desc = btn.getAttribute('data-desc');

                if (modalTitle) modalTitle.textContent = title;
                if (modalImg) {
                    modalImg.src = img;
                    modalImg.alt = title;
                }
                if (modalDesc) modalDesc.textContent = desc;

                if (modal) modal.classList.add('active');
            });
        });
    }

    // Cerrar Modal al hacer clic en botón 'X'
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (modal) modal.classList.remove('active');
        });
    }

    // Cerrar Modal al hacer clic fuera del contenido
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    // Ejecutar la carga inicial
    loadContent();
});
