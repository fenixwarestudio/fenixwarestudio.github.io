document.addEventListener('DOMContentLoaded', () => {
    // 1. Estado global del idioma
    let currentLang = localStorage.getItem('site_lang') || 'es';
    let globalData = null;

    // Elementos del DOM
    const langSelector = document.getElementById('lang-selector');

    // 2. Inicializar selector de idioma si está disponible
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

    // 3. Cargar datos del JSON
    function loadContent() {
        const jsonUrl = 'assets/data/us.json';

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
                console.error('Error i18n/Fetch en us.js:', error);
            });
    }

    // 4. Renderizar contenido
    function renderAll(data) {
        if (data.ui) {
            updateUIStaticTexts(data.ui);
        }
    }

    // 5. Mapear claves data-i18n y data-i18n-placeholder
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

    // Inicializar
    loadContent();
});
