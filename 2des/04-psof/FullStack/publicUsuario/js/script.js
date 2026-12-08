const API_URL = '/api/usuarios';

const titulo = document.getElementById('tituloLogin')
const formUsuario = document.getElementById('formUsuario')
const emailUsuario = document.getElementById('email')
const senhaUsuario = document.getElementById('senha')
const botaoLogin = document.getElementById('loginUsuario')
const mensagemErro = document.getElementById("")

botaoLogin.addEventListener('click', (event) => {
event.preventDefault();

const usuario = emailUsuario.value.trim();
const senha = senhaUsuario.value;

if(usuario === "lucas@gmail.com" && senha === "senha123") {
    window.location.href = "../publicUsuario/index.html"
}else {
    mensagemErro
}

})