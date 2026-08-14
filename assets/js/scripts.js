

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('product-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalImg = document.getElementById('modal-img');
    const modalDesc = document.getElementById('modal-desc');
    const closeModalBtn = document.querySelector('.close-modal-btn');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    // Abrir modal e inyectar datos de la tarjeta seleccionada
    openModalBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            const title = button.getAttribute('data-title');
            const img = button.getAttribute('data-img');
            const desc = button.getAttribute('data-desc');

            modalTitle.textContent = title;
            modalImg.src = img;
            modalImg.alt = title;
            modalDesc.textContent = desc;

            modal.classList.add('active');
        });
    });

    // Cerrar modal con el botón de la X
    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Cerrar modal al hacer clic en el fondo oscuro
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});
