// Define o endereco base da API criada no Back-end.
const API_URL = '/api/produtos';

// Guarda referencias dos elementos HTML que serao utilizados.
const formProduto = document.getElementById('formProduto');
const produtoId = document.getElementById('produtoId');
const nome = document.getElementById('nome');
const descricao = document.getElementById('descricao');
const preco = document.getElementById('preco');
const listaProdutos = document.getElementById('listaProdutos');
const mensagem = document.getElementById('mensagem');
const tituloFormulario = document.getElementById('tituloFormulario');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
const btnAtualizar = document.getElementById('btnAtualizar');

// Exibe uma mensagem na pagina e aplica uma classe visual.
function mostrarMensagem(texto, tipo = 'sucesso') {
    mensagem.textContent = texto; // Insere o texto sem interpretar HTML.
    mensagem.className = tipo; // Define a classe sucesso ou erro.
}

// Limpa o formulario e volta ao modo de cadastro.
function limparFormulario() {
    formProduto.reset(); // Limpa os campos visiveis.
    produtoId.value = ''; // Remove o ID que indicava uma edicao.
    tituloFormulario.textContent = 'Novo produto'; // Atualiza o titulo.
    btnSalvar.textContent = 'Cadastrar produto'; // Atualiza o botao.
    btnCancelar.hidden = true; // Esconde o botao de cancelar.
}

// GET: consulta todos os produtos na API.
async function listarProdutos() {
    try {
        const resposta = await fetch('http://localhost:3000/api/produtos'); // Faz uma requisicao GET.
        if (!resposta.ok) throw new Error('Nao foi possivel consultar os produtos.');

        const produtos = await resposta.json(); // Converte a resposta para JSON.
        listaProdutos.innerHTML = ''; // Limpa a tabela antes de preencher.

        if (produtos.length === 0) {
            const linha = document.createElement('tr');
            const coluna = document.createElement('td');
            coluna.colSpan = 5;
            coluna.textContent = 'Nenhum produto cadastrado.';
            linha.appendChild(coluna);
            listaProdutos.appendChild(linha);
            return;
        }

        // Percorre os produtos recebidos e cria uma linha para cada registro.
        produtos.forEach((produto) => {
            const linha = document.createElement('tr');

            // Cria as celulas com os dados do produto.
            [produto.id, produto.nome, produto.descricao || '-', formatarPreco(produto.preco)]
                .forEach((valor) => {
                    const coluna = document.createElement('td');
                    coluna.textContent = valor; // Usa textContent para evitar inserir HTML.
                    linha.appendChild(coluna);
                });

            // Cria a celula que recebera os botoes de acao.
            const colunaAcoes = document.createElement('td');
            const grupoBotoes = document.createElement('div');
            grupoBotoes.className = 'acoes';

            // Botao que carrega o produto no formulario para edicao.
            const botaoEditar = document.createElement('button');
            botaoEditar.textContent = 'Editar';
            botaoEditar.type = 'button';
            botaoEditar.addEventListener('click', () => prepararEdicao(produto));

            // Botao que exclui o produto.
            const botaoExcluir = document.createElement('button');
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.type = 'button';
            botaoExcluir.className = 'excluir';
            botaoExcluir.addEventListener('click', () => excluirProduto(produto.id));

            // Adiciona os botoes na linha da tabela.
            grupoBotoes.append(botaoEditar, botaoExcluir);
            colunaAcoes.appendChild(grupoBotoes);
            linha.appendChild(colunaAcoes);

            // Adiciona a linha pronta na tabela.
            listaProdutos.appendChild(linha);
        });
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro'); // Informa falhas de comunicacao.
    }
}

// Converte o preco para o formato monetario brasileiro.
function formatarPreco(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Prepara o formulario com os dados do produto que sera alterado.
function prepararEdicao(produto) {
    produtoId.value = produto.id; // Guarda o ID para a requisicao PUT.
    nome.value = produto.nome; // Preenche o nome.
    descricao.value = produto.descricao || ''; // Preenche a descricao.
    preco.value = Number(produto.preco).toFixed(2); // Preenche o preco.
    tituloFormulario.textContent = 'Editar produto'; // Altera o titulo.
    btnSalvar.textContent = 'Salvar alteracoes'; // Altera o botao.
    btnCancelar.hidden = false; // Mostra a opcao de cancelar.
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Leva o usuario ao formulario.
}

// POST ou PUT: envia os dados do formulario para a API.
formProduto.addEventListener('submit', async (evento) => {
    evento.preventDefault(); // Impede o recarregamento da pagina.

    // Monta o objeto que sera convertido para JSON.
    const dadosProduto = {
        nome: nome.value.trim(),
        descricao: descricao.value.trim(),
        preco: Number(preco.value)
    };

    // Se existe ID, a operacao sera PUT; caso contrario, sera POST.
    const estaEditando = produtoId.value !== '';
    const url = estaEditando ? `${API_URL}/${produtoId.value}` : API_URL;
    const metodo = estaEditando ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(url, {
            method: metodo, // Define o metodo HTTP.
            headers: { 'Content-Type': 'application/json' }, // Informa que o corpo e JSON.
            body: JSON.stringify(dadosProduto) // Converte o objeto em texto JSON.
        });

        const resultado = await resposta.json(); // Le a resposta do servidor.
        if (!resposta.ok) throw new Error(resultado.mensagem || 'Erro ao salvar produto.');

        mostrarMensagem(resultado.mensagem); // Mostra a confirmacao.
        limparFormulario(); // Limpa os campos.
        await listarProdutos(); // Atualiza a tabela com os dados do banco.
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro'); // Mostra o motivo da falha.
    }
});

// DELETE: solicita a exclusao de um produto.
async function excluirProduto(id) {
    // Pede confirmacao antes de excluir o registro.
    const confirmou = window.confirm('Deseja realmente excluir este produto?');
    if (!confirmou) return; // Interrompe se o usuario cancelar.

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE' // Define o metodo HTTP DELETE.
        });

        const resultado = await resposta.json(); // Le a resposta da API.
        if (!resposta.ok) throw new Error(resultado.mensagem || 'Erro ao excluir produto.');

        mostrarMensagem(resultado.mensagem); // Informa que a exclusao ocorreu.
        await listarProdutos(); // Atualiza a tabela.
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro'); // Exibe erros da requisicao.
    }
}



// Ao clicar em cancelar, limpa o formulario de edicao.
btnCancelar.addEventListener('click', limparFormulario);

// Ao clicar em atualizar lista, executa novamente o GET.
btnAtualizar.addEventListener('click', listarProdutos);

// Carrega os produtos assim que a pagina e iniciada.
listarProdutos();