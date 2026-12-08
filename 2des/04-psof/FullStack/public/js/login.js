const API_URL = '/api/usuarios';

const titulo = document.getElementById('tituloLogin')
const formUsuario = document.getElementById('formUsuario')
const emailUsuario = document.getElementById('email')
const senhaUsuario = document.getElementById('senha')
const botaoEntrar = document.getElementById('botaoEntrar')
const mensagemErro = document.getElementById("mensagemErro")

botaoEntrar.addEventListener('click', (event) => {
event.preventDefault();

    const usuario = emailUsuario.value.trim();
    const senha = senhaUsuario.value;

    if(usuario === "lucas@gmail.com" && senha === "senha123") {
        mensagemErro.textContent = "";
        window.location.href = "../public/index.html"
    }else {
        mensagemErro.textContent = "Usuário ou senha incorretos. Tente novamente."
    }
});

//Limpa a mensagem quando começar a digitar Novamente
[emailUsuario, senhaUsuario].forEach((campo) =>{
    campo.addEventListener('input', () =>{
        mensagemErro.textContent
    });
});