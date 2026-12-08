const crypto = require("crypto");

const gerarHash = (senha) => {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync(senha, salt, 64).toString("hex");
    return `${salt}:${hash}`;
};

//Verifica se a senha digitada corresponde a senha salva
const verificarSenha = (senha, senhaSalva) => {
    const [salt, hash] = senhaSalva.split(":");
    const hashSalvo = Buffer.from(hash, "hex")
    const novaHash = crypto.scryptSync(senha, salt, 64);
    return crypto.timingSafeEqual(novaHash, hashSalvo);
};

module.exports = {
    gerarHash,
    verificarSenha
};