const usuarioModel = require("../models/usuarioModel");

const cadastrar = async (req, res) => {
    try {
        const usuario = await usuarioModel.cadastrar(req.body);

        res.json(usuario).status(201).end();
    }catch (err) {
        res.json(err.message).status(500).end();
    }
};

const login = async (req, res) => {
    try {
        const usuario = await usuarioModel.login(req.body);

        // if(usuario.length() == 0) {
        //     res.json({"info": "E-mail ou Senha Incorretos"}).status(404).end();
        // }else {
        //     res.json(usuario[0]).status(200).end();
        // }

        (usuario.length === 0) 
        ? res.json({"info": "E-mail ou Senha Incorretos"}).status(404).end()
        : res.json(usuario[0]).status(200).end()
    }catch (err) {
        res.json(err.message).status(500).end();
    }
};

module.exports = {
    cadastrar,
    login
};