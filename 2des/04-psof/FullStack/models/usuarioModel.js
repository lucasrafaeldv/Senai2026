const db = require("../config/database.js");
const cripto = require("../utils/cripto.js");

const cadastrar = async ({nome, email, senha, isAdmin}) => {
    const senhaHash = cripto.gerarHash(senha);

    const [resultado] = await db.query(
        "INSERT INTO usuarios VALUES (DEFAULT, ?, ?, ?, ?)",
        [nome, email, senhaHash, isAdmin]
    );

    return {
        id: resultado.insertId,
        nome,
        email,
        isAdmin
    };
};

const login = async ({email, senha}) => {
    const [linha] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email]);
    
    // if(linha.length() == 0) {
    //     return [];
    // }else {
    //     if(cripto.verificarSenha(senha, linha[0].senha) == true) {
    //         delete linha[0].senha;
    //         return linha;
    //     }else {
    //         return [];
    //     }
    // }
    if(linha.length === 0 || cripto.verificarSenha(senha, linha[0].senha) == false) {
        return [];
    }else {
        delete linha[0].senha;
        return linha;
    }
};

module.exports = {
    cadastrar,
    login
}