let nomeCompleto = document.getElementById('nomeCompleto');
let sexo = document.getElementById('sexo');
let telefone = document.getElementById('telefone');
let consentimento = document.getElementById('consentimento');

const parametros = new URLSearchParams(window.location.search);
nomeCompleto.innerText = parametros.get('pname')
sexo.innerText = parametros.get('psexo')
telefone.innerText = parametros.get('pfone')
consentimento.innerText = parametros.get('paceito')