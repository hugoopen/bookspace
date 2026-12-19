# BookSpace — Biblioteca Digital

Desenvolvido por **Hugo Souza**, estudante de Desenvolvimento de Sistemas (Senac Pará), em busca do primeiro estágio em desenvolvimento web.  
[GitHub](https://github.com/hugoopen) · [LinkedIn](https://www.linkedin.com/in/hugosouza-dev)

**Demonstração:** https://hugoopen.github.io/bookspace/

---

## Sobre o projeto

O **BookSpace** é uma aplicação web front-end de gerenciamento de acervo de livros, desenvolvida como atividade prática de manipulação de DOM utilizando **HTML5**, **CSS3**, **JavaScript puro (ES6+)** e leitura de dados em **JSON** local.

O objetivo real não é simular um sistema de produção complexo, mas praticar a integração entre interface, estado em memória e eventos no navegador — consolidando a transição de uma lógica linear (como em Python) para a programação orientada a eventos e assíncrona no JavaScript.

---

## Funcionalidades implementadas

### 1. Carregamento assíncrono do acervo (`fetch`)
- Busca os registros iniciais em `dados/livros.json` usando `fetch()` com `async/await`.
- Verifica `response.ok` e trata falhas de carregamento ou status HTTP com `try/catch`, exibindo erro visual em `#mensagem` em caso de falha em vez de deixar a tela travada em `"Carregando biblioteca..."`.
- Mantém os dados carregados no array `livros`, servindo como fonte única de estado da aplicação.

### 2. Renderização dinâmica de cards
- Percorre a lista recebida com `.forEach()` dentro de `exibirLivrosNaTela(listaLivros)` e gera dinamicamente os elementos `.card` dentro da `<section id="listaLivros">`.
- Exibe capa, título (`<h3>`), autor, categoria, ano de publicação, status (`Disponível` ou `Emprestado`) e botão de ação.
- Aplica condicionalmente a classe `.emprestado` ao card quando `livro.disponivel` é `false`, acionando o destaque visual definido no `style.css`.

### 3. Empréstimo e devolução de livros
- Cada botão `.btn-acao` recebe o identificador do livro via atributo `data-id="${livro.id}"`.
- Após a renderização dos cards, o script seleciona os botões com `document.querySelectorAll(".btn-acao")`, lê `Number(botao.dataset.id)` no clique e localiza o objeto correspondente no array `livros` com `.find()`.
- Inverte `disponivel` (`true` ↔ `false`), reaplica os filtros ativos e atualiza os indicadores.

### 4. Indicadores em tempo real
- Atualiza os três painéis superiores do HTML:
  - `#totalLivros`: quantidade total via `livros.length`.
  - `#totalDisponiveis`: contagem com `livros.filter(livro => livro.disponivel === true).length`.
  - `#totalEmprestados`: contagem com `livros.filter(livro => livro.disponivel === false).length`.

### 5. Pesquisa e filtro de categoria combinados
- O dropdown `#filtroCategoria` (evento `change`) e o campo `#campoPesquisa` (evento `input`) chamam **a mesma função** (`filtrarPorCategoria`), garantindo que um filtro não sobrescreva o outro.
- O `.filter()` exige que **ambas** as condições sejam verdadeiras (`&&`):
  - Categoria selecionada é `""` ("Todas as categorias") ou igual à categoria do livro.
  - Texto pesquisado (`.trim().toLowerCase()`) está incluído (`.includes()`) no título **ou** (`||`) no autor em minúsculas.
- Quando nenhum livro corresponde à busca, exibe `"Nenhum livro encontrado"` em `#mensagem` com a classe `.erro`; quando há resultados, limpa texto e classe.

### 6. Cadastro de novos livros em memória
- Lê os campos `#titulo`, `#autor`, `#categoria` e `#ano` no clique de `#btnCadastrar`.
- Valida com `if` + `return` para impedir campos vazios, ano menor ou igual a zero, ou ano maior que o ano atual (`new Date().getFullYear()`).
- Cria um objeto no mesmo formato do JSON, gera um `id` numérico via `Date.now()`, define `disponivel: true` e adiciona ao final do array com `livros.push(novoLivro)`.
- Reexecuta a filtragem e a atualização dos indicadores, exibe confirmação em `#mensagem` com a classe `.sucesso` e limpa os campos de texto/número.

### 7. Tema claro e escuro
- O botão `#btnTema` alterna a classe `.tema-escuro` no `document.body` usando `classList.toggle()`.

---

## Estrutura de arquivos

```text
bookspace/
├── css/
│   └── style.css
├── dados/
│   └── livros.json
├── js/
│   └── script.js
├── index.html
└── README.md
```

---

## Estrutura dos dados (`dados/livros.json`)

O acervo inicial possui 6 livros. Cada registro segue este formato:

```json
{
  "id": 1,
  "titulo": "Código Limpo",
  "autor": "Robert C. Martin",
  "categoria": "Programação",
  "ano": 2008,
  "disponivel": true
}
```

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | `number` | Identificador único (novos registros usam `Date.now()`). |
| `titulo` | `string` | Título da obra. |
| `autor` | `string` | Nome do(a) autor(a). |
| `categoria` | `string` | `Programação`, `Tecnologia` ou `Literatura`. |
| `ano` | `number` | Ano de publicação. |
| `disponivel` | `boolean` | `true` para disponível; `false` para emprestado. |

---

## Tecnologias utilizadas

- **HTML5** — estrutura semântica da página e formulário de cadastro.
- **CSS3** — layout responsivo com Flexbox, estilização de cards, estados de erro/sucesso e tema escuro.
- **JavaScript (ES6+)** — manipulação de DOM, eventos, `async/await`, Fetch API e métodos de array (`forEach`, `filter`, `find`, `push`).
- **JSON** — fonte de dados local.

---

## Como executar localmente

Como o projeto utiliza `fetch()` para ler `dados/livros.json`, abrir o arquivo `index.html` diretamente com duplo clique (`file://`) não funciona devido ao bloqueio de CORS do navegador. Utilize um servidor HTTP local:

### Opção 1: Live Server (VS Code)
1. Abra a pasta **`bookspace`** no VS Code.
2. Clique com o botão direito em `index.html` e selecione **Open with Live Server**.
3. Acesse o endereço exibido no navegador (geralmente `http://127.0.0.1:5500/`).

### Opção 2: Servidor local com Python
1. No terminal, entre na pasta **`bookspace`**.
2. Execute:
   ```bash
   python -m http.server 5500
   ```
3. Acesse `http://localhost:5500/` no navegador.

---

## Limitações e falhas conhecidas

Documentação honesta do que ainda falta ou pode ser melhorado na versão atual:

- **Sem persistência de dados:** como não há back-end nem `localStorage`, livros cadastrados e alterações de empréstimo/devolução ficam apenas em memória e são perdidos ao recarregar a página.
- **Sem persistência de tema:** o modo escuro volta ao tema claro quando a página é recarregada.
- **Pesquisa sensível a acentos:** a comparação usa apenas `toLowerCase()` e `includes()`, portanto buscar `"codigo"` não encontra `"Código Limpo"`.
- **Nomenclatura no JavaScript:** algumas variáveis e funções ainda carregam nomes pouco precisos ou pequenos erros de digitação da primeira versão (por exemplo, `filtrarPorCategoria` também controla a pesquisa por texto; `listrarTodosOsLivro` e `pequisas` podem ser padronizados).
- **Sem edição ou exclusão:** é possível cadastrar, pesquisar, filtrar, emprestar e devolver, mas ainda não há opção de editar ou remover livros do acervo.
- **Sem testes automatizados:** toda a validação atual foi feita manualmente no navegador.

---

## Próximos passos planejados

- Adicionar uma captura de tela no topo do README.
- Persistir acervo e tema escolhido usando `localStorage`.
- Escapar entradas do usuário antes de inserir via `innerHTML`.
- Ignorar acentos na busca com `normalize("NFD").replace(/[\u0300-\u036f]/g, "")`.
- Refatorar nomes de funções e variáveis no `script.js` (ex.: renomear `filtrarPorCategoria` para `aplicarFiltros`).
- Adicionar ações de **editar** e **excluir** livros.
- Substituir o emoji genérico da capa por imagens ou ícones específicos por categoria.
