// Define o endereço da minha API
const API_URL = '/api/produtos'

// Pegando todos os elementos colocados no nosso HTML
const formProduto = document.getElementById('formProduto');
const produtoId = document.getElementById('produtoId');
const nome = document.getElementById('nome');
const descricao = document.getElementById('descricao');
const preco = document.getElementById('preco');
const listaProduto = document.getElementById('listaProduto');
const mensagem = document.getElementById('mensagem');
const tituloFormulario = document.getElementById('tituloFormulario');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
const btnAtualizar = document.getElementById('btnAtualizar');

// Exibe uma mensagem na pagina e aplica uma classe visual
function mostrarMensagem (texto, tipo = 'sucesso'){
    mensagem.textContent = texto; //Insere um texto sem interpretação do HTML
    mensagem.className = tipo; //Define a Classe sucesso ou erro
}

//Limpar o formulário e volta ao modo de cadastro
function limparFormulario(){
    formProduto.reset(); // Limpar os campos
    produtoId.value = ''; //Remove o ID
    tituloFormulario.textContent = 'Novo Produto'; //Muda o titulo
    btnSalvar.textContent = 'Cadastrar Produto'; //Atualiza o texto do botão
    btnCancelar.hidden = true; //Esconde o botão de Cancelar.
}


// GET: consulta todos os produtos da API.
async function listarProdutos(){
    try {
        const resposta = await fetch('http://localhost:3000/api/produtos'); //Ela ta fazendo uma requisição GET 
        if(!resposta.ok) throw new Error('Não foi possível consultar os produtos');

        const produtos = await resposta.json(); //Converter a resposta para JSON.
        listaProduto.innerHTML = ''; // Limpando a tabela antes de preencher;

        if(produtos.length === 0){
            const linha = document.createElement('tr');
            const coluna = document.createElement('td');
            coluna.colSpan = 5; //Criando células na tabela.
            coluna.textContent = 'Nenhum produto cadastrado';
            linha.appendChild(coluna)
            listaProduto.appendChild(linha);
            return;
        }

        //Percorrer os produtos recebidos e criar uma linha para cada produto.
        produtos.forEach((produto) => {
            const linha = document.createElement('tr');

            //Criar as celulas com os dados do produto
            [produto.id, produto.nome, produto.descricao || '-', formatarPreco(produto.preco)]
                .forEach((valor)=>{
                    const coluna = document.createElement('td');
                    coluna.textContent = valor //usa o textContent para enviar os dados
                    linha.appendChild(coluna);
                })
            
            //cria a célula que recebera os botões de ação
            const colunaAcoes = document.createElement('td');
            const grupoBotoes = document.createElement('div');
            grupoBotoes.className = 'acoes'

            //cria um botão que carrega o produto no formulário para edição.
            const botaoEditar = document.createElement('button');
            botaoEditar.textContent = 'Editar';
            botaoEditar.type = 'button'
            botaoEditar.addEventListener('click', () => prepararEdicao(produto));

            //criando o botão de excluir produto.
            const botaoExcluir = document.createElement('button');
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.type = 'button';
            botaoExcluir.className = 'excluir';
            botaoExcluir.addEventListener('click', () => excluirProduto(produto.id))

            //Adicionar os botões na linha da tabela
            grupoBotoes.append(botaoEditar, botaoExcluir);
            colunaAcoes.appendChild(grupoBotoes);
            linha.appendChild(colunaAcoes);

            //Adiciona a linha pronta na tabela
            listaProduto.appendChild(linha);
        });

    } catch (erro) {
        mostrarMensagem(erro.mensagem, 'erro'); //Informa falhas de comunicação 
    }
}

// DELETE: Solicita e exclusão de um produto.
async function excluirProduto(id){
    //pedir a confirmação antes de excluir o produto
    const confirmou = window.confirm('Deseja realmente excluir esse produto?');

    if(!confirmou) return //Interrompe se o usuário cancelar.

    try {
        const resposta = await fetch(`http://localhost:3000/api/produtos/${id}`, {
            method: 'DELETE' //Define o metado HTTP DELETE
        });

        const resultado = await resposta.json(); //Le a resposta da API

        if(!resposta.ok) throw new Error(resultado.mensagem || 'Erro ao excluir o produto');

        listarProdutos(); //Para atualizar a tabela    
    } catch (erro) {
        mostrarMensagem(erro.mensagem, 'erro'); //Exibe erro da requisição
    }
}

// Converter texto para o formato monetario do Brasil;
function formatarPreco(valor){
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency:'BRL'
    });
}

//POST ou PUT: envia os dados do formulário para API
formProduto.addEventListener('submit', async (evento) => {
    evento.preventDefault(); //Impede o recarregamento da página;

    //monta o objeto que será convertido para json
    const dadosProduto = {
        nome: nome.value.trim(),
        descricao: descricao.value.trim(),
        preco: Number(preco.value)
    };

    // Se existir o ID, a operação será um PUT, caso contrario será um POST.
    const estaEditando = produtoId.value !== ''
    const url = estaEditando ? `http://localhost:3000/api/produtos/${produtoId.value}` 
        : 'http://localhost:3000/api/produtos';
    const metodo = estaEditando ? 'PUT' : 'POST';


    try {
        const resposta = await fetch (url, {
            method: metodo, // Define o metodo HTTP (put ou post)
            headers: { 'Content-type': 'application/json'}, //Informo que o corpo é JSON.
            body: JSON.stringify(dadosProduto) //Converte o objeto em JSON
        });

        const resultado = await resposta.json(); //Le a resposta do servidor;
        if (!resposta.ok) throw new Error(resultado.mensagem || 'Erro ao salvar o produto');

        mostrarMensagem(resultado.mensagem); //mostra a confirmação
        limparFormulario();
        listarProdutos()
    } catch (erro) {
        mostrarMensagem(erro.mensagem, 'erro'); //Mostra o motivo da falha
    }
});


function prepararEdicao(produto){
    produtoId.value = produto.id; //guarda o id para requisição PUT
    nome.value = produto.nome; //preenche o nome
    descricao.value = produto.descricao || ''; //preenche a descrição;
    preco.value = Number(produto.preco).toFixed(2);
    tituloFormulario.textContent = 'Editar produto'; //Altera o titulo.
    btnSalvar.textContent = 'Salvar alterações'; //muda o texto do botão
    btnCancelar.hidden = false; //Mostra a opção de cancelar;
    window.scrollTo({ top: 0, behavior: 'smooth'}) //Leva o usuario ao formulario
}

btnCancelar.addEventListener('click', limparFormulario);

btnAtualizar.addEventListener('click', listarProdutos);

listarProdutos();