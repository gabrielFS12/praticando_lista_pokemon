const btnTrocarTema = document.getElementById('botao-alterar-tema')
const body = document.querySelector('body')
const imagemBotaoTrocaDeTema = document.querySelector('.imagem-botao')

btnTrocarTema.addEventListener('click', validarClique)

function validarClique() {
    const modoEscuroEstaAtivo = body.classList.contains('modo-escuro')
    
    body.classList.toggle('modo-escuro')

    if(modoEscuroEstaAtivo) {
        // body.classList.remove('modo-escuro')
        imagemBotaoTrocaDeTema.setAttribute('src', './src/imagens/sun.png')
    }else {
        // body.classList.add('modo-escuro')
        imagemBotaoTrocaDeTema.setAttribute('src', './src/imagens/moon.png')
    }
}