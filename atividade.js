
window.onload = function() {
    const botao = document.getElementById("botaoMudarCor")
    botao.addEventListener("click", mudarCorFundo)
    
    const botaoTitulo = document.getElementById("TituloBotao")
    botaoTitulo.addEventListener("click", mudarCorTitulo)

   
}

function mudarCorFundo() {
    const cores = ["blue", "red", "green", "purple", "orange", "yellow", "pink", "brown", "black", "white"]
    const fundo = document.getElementById("Mudar Cor do fundo")
    const indice = Math.floor(Math.random() * cores.length)
    fundo.style.backgroundColor = cores[indice]
}

function mudarCorTitulo() {
    const cores = ["blue", "red", "green", "purple", "orange", "yellow", "pink", "brown", "black", "white"]
    const titulo = document.getElementById("TituloBotao")
    const indice = Math.floor(Math.random() * cores.length)
    titulo.style.color = cores[indice]
}



