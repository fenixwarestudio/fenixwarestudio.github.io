document.addEventListener('DOMContentLoaded', () => {
    // 1. Detectar el idioma adecuado (Navegador o localStorage)
    function getInitialLanguage() {
        const savedLang = localStorage.getItem('user_lang');
        if (savedLang) return savedLang;

        const userLang = navigator.language || navigator.userLanguage || 'es';
        return userLang.toLowerCase().startsWith('es') ? 'es' : 'en';
    }

    let currentLang = getInitialLanguage();

    const langSelector = document.getElementById('lang-selector');
    const carouselContainer = document.getElementById('dynamic-carousel-container');
    const valueCardsContainer = document.getElementById('dynamic-value-cards');
    const insigniaContainer = document.getElementById('dynamic-insignia-products');
    
    // Modal
    const modal = document.getElementById('product-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalImg = document.getElementById('modal-img');
    const modalDesc = document.getElementById('modal-desc');
    const closeModalBtn = document.querySelector('.close-modal-btn');

    // Sincronizar el selector de idioma
    if (langSelector) {
        langSelector.value = currentLang;
        langSelector.addEventListener('change', (e) => {
            currentLang = e.target.value;
            localStorage.setItem('user_lang', currentLang);
            loadAndRenderContent();
        });
    }

    // 2. Cargar y renderizar los datos del JSON
    function loadAndRenderContent() {
        fetch('./assets/data/content.json')
            .then(response => {
                if (!response.ok) throw new Error('Error al cargar content.json');
                return response.json();
            })
            .then(data => {
                // Actualizar UI Estática (Nav, Labels, Footer, Placeholders)
                updateUIStaticTexts(data.ui);

                // Renderizar Carrusel
                if (carouselContainer && data.carousel) {
                    renderCarousel(data.carousel, carouselContainer);
                }

                // Renderizar Tarjetas de Valor
                if (valueCardsContainer && data.valueCards) {
                    renderValueCards(data.valueCards, valueCardsContainer);
                }

                // Renderizar Productos Insignia
                if (insigniaContainer && data.insigniaProducts) {
                    renderInsigniaProducts(data.insigniaProducts, insigniaContainer);
                }
            })
            .catch(error => console.error('Error i18n:', error));
    }

    // Traducir UI Estática y Placeholders
    function updateUIStaticTexts(uiData) {
        if (!uiData) return;

        // Textos normales
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (uiData[key] && uiData[key][currentLang]) {
                element.textContent = uiData[key][currentLang];
            }
        });

        // Placeholders de formularios
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (uiData[key] && uiData[key][currentLang]) {
                element.placeholder = uiData[key][currentLang];
            }
        });
    }

    // Renderizar Carrusel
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
                        <a href="${slide.link}" class="btn-primary">${btnText}</a>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', slideHTML);
        });
    }

    // Renderizar Tarjetas de Valor
    function renderValueCards(cards, container) {
        container.innerHTML = '';
        cards.forEach(card => {
            const title = card.title[currentLang] || card.title['es'];
            const desc = card.desc[currentLang] || card.desc['es'];
            const btnText = card.btnText[currentLang] || card.btnText['es'];

            const cardHTML = `
                <div class="card-item">
                    <i class="${card.icon} icon-large"></i>
                    <h3>${title}</h3>
                    <p>${desc}</p>
                    <a href="${card.link}" class="cta-button secondary-btn">${btnText}</a>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', cardHTML);
        });
    }

    // Renderizar Productos Insignia
    function renderInsigniaProducts(products, container) {
        container.innerHTML = '';
        products.forEach(prod => {
            const title = prod.title[currentLang] || prod.title['es'];
            const shortDesc = prod.shortDesc[currentLang] || prod.shortDesc['es'];
            const modalTitleText = prod.modalTitle[currentLang] || prod.modalTitle['es'];
            const modalDescText = prod.modalDesc[currentLang] || prod.modalDesc['es'];
            const btnText = currentLang === 'es' ? 'Más Info' : 'More Info';

            const prodHTML = `
                <article class="product-card insignia">
                    <img src="${prod.img}" alt="${prod.alt}">
                    <h3>${title}</h3>
                    <p>${shortDesc}</p>
                    <a href="#" 
                       class="cta-button tertiary-btn open-modal-btn"
                       data-title="${modalTitleText}"
                       data-img="${prod.modalImg}"
                       data-desc="${modalDescText}">
                       ${btnText}
                    </a>
                </article>
            `;
            container.insertAdjacentHTML('beforeend', prodHTML);
        });

        bindModalEvents();
    }

    // Control del Modal
    function bindModalEvents() {
        const openModalBtns = document.querySelectorAll('.open-modal-btn');
        openModalBtns.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                modalTitle.textContent = button.getAttribute('data-title');
                modalImg.src = button.getAttribute('data-img');
                modalImg.alt = button.getAttribute('data-title');
                modalDesc.textContent = button.getAttribute('data-desc');
                modal.classList.add('active');
            });
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));
    }
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    }

    // Cargar contenido al iniciar
    loadAndRenderContent();
});
