const crypto = require('crypto');

const gerarHash = (senha) => {
    //Chamo a biblioteca crypto, randomBytes = gera um numero aleatorio diante a muitos
    const salt = crypto.randomBytes(16).toString('hex')

    //Aqui passo a senha geral do usuario e o tamanho dos bytes
    const hash = crypto.scryptSync(senha, salt, 64).toString('hex');

    return `${salt}:${hash}`;
};

const verificarSenha = (senha, senhaSalva) => {
    const[salt,hash] = senhaSalva.split(':');
    const novaHash = crypto.scryptSync(senha,salt, 64).toString('hex');
    return crypto.timingSafeEqual(novaHash, Buffer.from(hash, 'hex'));
};

module.exports = {
    gerarHash,
    verificarSenha
}