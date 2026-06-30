// Captura dos elementos do HTML
const modalOverlay = document.getElementById('modal-ajuda');
const btnAbrir = document.getElementById('abrir-modal');
const btnFechar = document.getElementById('fechar-modal');

// Abre o modal adicionando a classe 'mostrar'
btnAbrir.addEventListener('click', () => {
    modalOverlay.classList.add('mostrar');
});

// Fecha o modal removendo a classe 'mostrar'
btnFechar.addEventListener('click', () => {
    modalOverlay.classList.remove('mostrar');
});

// Fecha opcional se o usuário clicar fora da caixinha branca
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('mostrar');
    }
});
