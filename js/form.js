let nomeCompleto = document.getElementById('pname');
let erroPname = document.getElementById('erroPname');
let sexo = document.getElementById('psexo');
let erroSexo = document.getElementById('erroSexo');
let telefone = document.getElementById('pfone');
let erroPfone = document.getElementById('erroPfone');
let aceito = document.getElementById('aceito');
let erroAceito = document.getElementById('erroAceito');
let enviar = document.getElementById('submit');
let formulario = document.getElementById('formulario');

function validarCampoNome() {
  let nomeDigitado = nomeCompleto.value; 
  if (nomeDigitado == ""){
    erroPname.innerText = "Preencha o campo nome."
  }
  else {
    erroPname.innerText = ""
  }
}
nomeCompleto.addEventListener('keyup', function() {
    validarCampoNome()
});
nomeCompleto.addEventListener('blur', function() {
    validarCampoNome()
});

function validarSexo() {
  let sexoSelecionado = sexo.value;
  if (sexoSelecionado == ""){
    erroSexo.innerText = "Selecione um campo."
  }
  else {
    erroSexo.innerText = ""
  }

}
sexo.addEventListener('change', function() {
    validarSexo() 
});

function validarTelefone() {
  let telefoneDigitado = pfone.value;
  if (telefoneDigitado == ""){
    erroPfone.innerText = "Preencha o campo telefone."
  }
  else {
    erroPfone.innerText = ""
  }
}
telefone.addEventListener('keyup', function() {
    validarTelefone()
});
telefone.addEventListener('blur', function() {
    validarTelefone()
});

function validarConsentimento() {
  let validarConsentimento = aceito.checked; 
  if (validarConsentimento){
    erroAceito.innerText = ""
  }
  else {
    erroAceito.innerText = "Você precisa aceitar, para dar continuidade."
  }
}
aceito.addEventListener('click', function() {
    validarConsentimento()
});

formulario.addEventListener('submit', function(event) {
  validarCampoNome();
  validarSexo();
  validarTelefone();
  validarConsentimento();
  
  let formularioValido = erroPname.innerText == "" &&
  erroSexo.innerText == "" &&
  erroPfone.innerText == "" &&
  erroAceito.innerText == "";
  if (!formularioValido) {
    event.preventDefault();
  }
})