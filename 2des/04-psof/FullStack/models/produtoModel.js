//MODEL ele é responsável por conversar com o Banco de dados.

//Importa o pool de conexoes com o MySQL
const db = require('../config/database');

//Definir todas as consultas relacionas aos produtos;
const ProdutoModel = {

    //async (Assíncrona) = Permite iniciar uma tarefa e continuar 
    //executando outras instruções enquanto aguarda a conclusão

    //sync (Síncrona) = executa uma tarefa por vez, A próxima instrução espera a anterior terminar

    //READ
    async listarTodos() {
        //Busca produtos cadastrados (SELECT)
        const [linhas] = await db.query(
            'SELECT id, nome, descricao, preco, criado_em FROM produtos ORDER BY id DESC',
        );
        return linhas; //Devolve a lista encontrada
    },

    //Busca um produto pelo ID (SELECT com WHERE)
    //READONLY
    async buscarPorID(id){
        const [linhas] = await db.query (
            'SELECT id, nome, descricao, preco, criado_em FROM produtos WHERE id = ?', 
            [id] // o ? receve o valor de id.
        );
        return linhas[0]; // Retorna o primeiro resultado
    },

    //Cadastrar um Produto
    async criar(produto){
        const { nome, descricao, preco} = produto; //Extrair os dados recebidos;
        const [resultado] = await db.query (
            'INSERT INTO produtos (nome, descricao, preco) VALUES (?, ?, ?)',
            [nome, descricao || null, preco] // Envia os valores separadamente para o SQL     
        )
        return resultado.insertId; //retorna o ID gerado pelo MySQL
    },

    async atualizar(id, produto){
        const { nome, descricao, preco } = produto //Extra os novos dados;
        const [resultado] = await db.query(
            'UPDATE produtos SET nome = ?, descricao = ?, preco = ? where id = ?',
            [nome, descricao || null, preco, id] // define os valores e o produto alvo;
        )
        return resultado.affectedRows; // Informa quantas linhas foram afetadas.
    },

    async excluir(id) { 
        const [resultado] = await db.query (
            'DELETE FROM produtos WHERE id = ?',
            [id]
        );
        return resultado.affectedRows;
    }
};   

module.exports = ProdutoModel;