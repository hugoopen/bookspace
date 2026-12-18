const btnTema = document.getElementById("btnTema")
btnTema.addEventListener("click", function () {
    document.body.classList.toggle("tema-escuro")
})

let livros = []
const fetchLivro = async () => {
    try {
        const responde = await fetch("dados/livros.json")
        if (!responde.ok) {
            throw new Error(`Resposta pelo status: ${responde.status}`);
        }
        livros = await responde.json()
        console.log(livros);
        exibirLivrosNaTela(livros)
        atualizacoesPorStatus()
        mensagemPersonalizada.textContent = ""
    } catch (error) {
        console.error(error.message);
        mensagemPersonalizada.textContent = "Erro ao carregar biblioteca"
        mensagemPersonalizada.className = "erro"
    }
}
fetchLivro()

const listrarTodosOsLivro = document.getElementById("listaLivros")
function exibirLivrosNaTela(listaLivros) {
    listrarTodosOsLivro.innerHTML = ""

    listaLivros.forEach(livro => {
        let disponivel = livro.disponivel ? "Disponível" : "Emprestado"

        listrarTodosOsLivro.innerHTML += `
        <div class="card ${livro.disponivel ? "" : "emprestado"}">
            <div class="capa">📘</div>
                <h3>${livro.titulo}</h3>
                <p>${livro.autor}</p>
                <p>${livro.categoria}</p>
                <p>${livro.ano}</p>
                <p class="status">${disponivel}</p>
                <button class="btn-acao" data-id="${livro.id}">${livro.disponivel ? "Emprestar" : "Devolver"}</button>
        </div>
        `
    });

    const butoes = document.querySelectorAll(".btn-acao")
    butoes.forEach(botao => {
        botao.addEventListener("click", () => {
            const id = Number(botao.dataset.id)
            const livrosEncontrado = livros.find(livro => livro.id === id)
            if (livrosEncontrado) {
                livrosEncontrado.disponivel = !livrosEncontrado.disponivel
                filtrarPorCategoria()
                atualizacoesPorStatus()
            }
        })
    });
}

const totalLivros = document.getElementById("totalLivros")
const totalDisponiveis = document.getElementById("totalDisponiveis")
const totalEmprestados = document.getElementById("totalEmprestados")
function atualizacoesPorStatus() {
    totalLivros.textContent = livros.length

    totalDisponiveis.textContent = livros.filter(livro => livro.disponivel === true).length

    totalEmprestados.textContent = livros.filter(livro => livro.disponivel === false).length
}

const filtrosLivro = document.getElementById("filtroCategoria")
const campoPesquisa = document.getElementById("campoPesquisa")
const mensagemPersonalizada = document.getElementById("mensagem")
function filtrarPorCategoria() {
    const categoria = filtrosLivro.value
    const pequisas = campoPesquisa.value.trim().toLowerCase()
    const livrosFiltrados = livros.filter(livro => {
        const categoriasDisponivelParaBusca = categoria === "" || livro.categoria === categoria
        const livrosDisponivelParaPesquisa = livro.titulo.toLowerCase().includes(pequisas) || livro.autor.toLowerCase().includes(pequisas)

        return categoriasDisponivelParaBusca && livrosDisponivelParaPesquisa
    })

    exibirLivrosNaTela(livrosFiltrados)

    if (livrosFiltrados.length === 0) {
        mensagemPersonalizada.textContent = "Nenhum livro encontrado"
        mensagemPersonalizada.className = "erro"
    } else {
        mensagemPersonalizada.textContent = ""
        mensagemPersonalizada.className = ""
    }

}
filtrosLivro.addEventListener("change", filtrarPorCategoria)
campoPesquisa.addEventListener("input", filtrarPorCategoria)

const tituloLivro = document.getElementById("titulo")
const autorLivro = document.getElementById("autor")
const categoriaLivro = document.getElementById("categoria")
const anoLancamentoLivro = document.getElementById("ano")
const btnCadastrarLivro = document.getElementById("btnCadastrar")
btnCadastrarLivro.addEventListener("click", () => {
    const titulo = tituloLivro.value.trim()
    const autor = autorLivro.value.trim()
    const categoria = categoriaLivro.value.trim()
    const ano = Number(anoLancamentoLivro.value)

    if (titulo === "" || autor === "" || ano <= 0 || ano > new Date().getFullYear() || categoria === "") {
        mensagemPersonalizada.textContent = "Preencha todos os campos corretamente."
        mensagemPersonalizada.className = "erro"
        return
    }

    const novoLivro = {
        id: Date.now(),
        titulo: titulo,
        autor: autor,
        categoria: categoria,
        ano: ano,
        disponivel: true
    }
    livros.push(novoLivro)
    filtrarPorCategoria()
    atualizacoesPorStatus()

    mensagemPersonalizada.textContent = "Livro cadastrado com sucesso!"
    mensagemPersonalizada.className = "sucesso"

    tituloLivro.value = ""
    autorLivro.value = ""
    anoLancamentoLivro.value = ""
})