let jogador = null;
let vencedor = null;

const jogadorSelecionado = document.getElementById('jogador-selecionado');
const vencedorSelecionado = document.getElementById('vencedor-selecionado');
const btnReiniciar = document.getElementById('btn-reiniciar');
const quadrados = Array.from(document.getElementsByClassName('quadrado'));

const COMBINACOES_VITORIA = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

mudarJogador('X');

function escolherQuadrado(id) {
    if (vencedor !== null) {
        return;
    }

    const quadrado = document.getElementById(id);
    if (!quadrado || quadrado.textContent !== '') {
        return;
    }

    quadrado.textContent = jogador;
    quadrado.setAttribute('aria-label', `Quadrado ${id}: ${jogador}`);

    const proximoJogador = jogador === 'X' ? 'O' : 'X';
    mudarJogador(proximoJogador);
    checarVencedor();
}

function mudarJogador(valor) {
    jogador = valor;
    jogadorSelecionado.textContent = jogador;
}

function checarVencedor() {
    for (const [a, b, c] of COMBINACOES_VITORIA) {
        const qa = quadrados[a];
        const qb = quadrados[b];
        const qc = quadrados[c];

        if (checaSequencia(qa, qb, qc)) {
            mudarCorQuadrado(qa, qb, qc);
            mudarVencedor(qa.textContent);
            return;
        }
    }

    if (quadrados.every((q) => q.textContent !== '')) {
        vencedor = 'Empate';
        vencedorSelecionado.textContent = 'Empate (deu velha!)';
    }
}

function mudarVencedor(simbolo) {
    vencedor = simbolo;
    vencedorSelecionado.textContent = vencedor;
}

function mudarCorQuadrado(qa, qb, qc) {
    qa.classList.add('vencedor');
    qb.classList.add('vencedor');
    qc.classList.add('vencedor');
}

function checaSequencia(qa, qb, qc) {
    return (
        qa.textContent !== '' &&
        qa.textContent === qb.textContent &&
        qb.textContent === qc.textContent
    );
}

function reiniciar() {
    vencedor = null;
    vencedorSelecionado.textContent = '';

    for (let i = 0; i < quadrados.length; i++) {
        const quadrado = quadrados[i];
        quadrado.textContent = '';
        quadrado.classList.remove('vencedor');
        quadrado.setAttribute('aria-label', `Quadrado ${i + 1}`);
    }

    mudarJogador('X');
}

quadrados.forEach((quadrado) => {
    quadrado.addEventListener('click', () => {
        escolherQuadrado(quadrado.id);
    });
});

btnReiniciar.addEventListener('click', reiniciar);
