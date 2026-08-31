const botaoLua = document.getElementById('botao-lua');

if (botaoLua) {
    const atualizarTema = () => {
        const modoClaro = document.body.classList.contains('light-mode');
        botaoLua.textContent = modoClaro ? '☀️' : '🌙';
        botaoLua.setAttribute('aria-label', modoClaro ? 'Ativar modo escuro' : 'Ativar modo claro');
        localStorage.setItem('tema', modoClaro ? 'light' : 'dark');
    };

    const temaSalvo = localStorage.getItem('tema');
    if (temaSalvo === 'light') {
        document.body.classList.add('light-mode');
    }

    atualizarTema();

    botaoLua.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        atualizarTema();
    });
}