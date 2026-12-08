//Importar o MODEL, responsavel por conversar com nosso banco de dados!
const ProdutoModel = require('../models/produtoModel')

//Agrupa as funções que atendem as requisicoes HTTP.
const ProdutoController = {
    // GET / api / Produtos - lista todos os produtos;
    async listar(req, res) {
        try {
            const produtos = await ProdutoModel.listarTodos(); //Consulta o MODEL
            return res.status(200).json(produtos); //responde com a lista em json;
        }catch(erro){
            console.error('Erro ao listar produtos:', erro ); //Registra o erro no terminal
            return res.status(500).json({Mensagem: 'Erro ao consultar produto'});
        }
    },

    //GET / API / Produtos /:id - consulta um produto em especifico.
    async buscarPorId(req, res){
        try{
            const id = Number(req.params.id); //converter o parametro da URL em numero;
            if(!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({mensagem: 'id invalido'});
            }

            const produto = await ProdutoModel.buscarPorID(id); //procura o produto
            if(!produto) {
                return res.status(404).json({mensagem: 'produto não encontrado'});
            }

            return res.status(200).json(produto) //Retorna o produto encontrado
        } catch(erro) {
            console.error('Erro ao buscar produto:', erro);
            return res.status(500).json({mensagem: 'Erro ao consultar produto'});
        }
    },

    //POST / API /Produtos - Cadastra um novo produto
    async criar(req, res){
        try{
            const { nome, descricao, preco } = req.body; //Le os dados enviados pelo FRONT-END
            const precoNumero = Number(preco);

            //valida os campos obrigatórios antes de acessa o banco;
            if(!nome || !String(nome).trim() || preco === undefined ||
                preco === '' || !Number.isFinite(precoNumero) || precoNumero < 0) {
                    return res.status(400).json({mensagem: 'informe valores validos'});
            }
            
            const id = await ProdutoModel.criar({
                nome: String(nome).trim(),
                descricao : descricao ? String(descricao).trim() : null, //if ternário
                preco: precoNumero
            });

            return res.status(201).json({ mensagem: 'Produto cadastrado com sucesso!', id})

        } catch (erro) {
            console.error('Erro ao cadastrar produto', erro);
            return res.status(500).json({ mensagem: 'Erro ao cadastrar produto.'})
        }
    },

    ////PUT / API /Produtos
    async atualizar(req, res) {
        try {
            //Obtem o ID enviado pela URL
            const id = Number(req.params.id);
            const { nome, descricao, preco } = req.body;
            const precoNumero = Number(preco)

            if(!Number.isInteger(id) || id <=0){
                return res.status(400).json({mensagem: 'ID Inválido'})
            }

            if(!nome || !String(nome).trim() || preco === undefined ||
                preco === ''|| !Number.isFinite(precoNumero) || precoNumero < 0) {
                    return res.status(400).json({mensagem: 'Nome e/ou preço inválido'})
            }

            //Validar se o produto existe
            const produtoExiste = await ProdutoModel.buscarPorID(id);

            if(!produtoExiste) { 
                return res.status(404).json({mensagem: 'Produto não encontrado'});
            }

            await ProdutoModel.atualizar(id, {
                nome: String(nome).trim(),
                descricao: descricao ? String(descricao).trim() : null,
                preco: precoNumero
            });

            return res.status(200).json({mensagem: 'Produto atualizado com sucesso'})
        } catch (erro){
            console.error('Erro ao atualizar produto', erro)
            return res.status(500).json({ mensagem: 'Erro ao atualizar produto' })
        }
    },

    async excluir ( req, res ){
        try {
            const id = Number(req.params.id);

            if(!Number.isInteger(id) || id <=0){
                return res.status(400).json({mensagem: 'ID Inválido'})
            }

            const quantidadeExcluida = await ProdutoModel.excluir(id); //executa o delete

            if(quantidadeExcluida === 0) {
                return res.status(400).json({mensagem: 'Produto não encontrado'});
            }

            return res.status(200).json({ mensagem: 'Produto excluido com sucesso!'})
        } catch (erro) {
            console.error('Erro ao excluir produto', erro)
            return res.status(500).json({mensagem: 'Erro ao excluir produto.'})
        }
    }
}
//Exportar as funções utilizadas pela rota
module.exports = ProdutoController