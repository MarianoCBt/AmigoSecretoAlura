// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];
let amigoAgregado = "";


function agregarAmigo(){
    
    if (document.getElementById('amigo').value != "") {
        listaAmigos.push(document.getElementById('amigo').value);
        listadoAmigos()
    }
    else{
        alert("Debes ingresar el nombre del amigo");
    }
    limpiarCaja()
}

function sortearAmigo(){
    if(listaAmigos.length > 0){
        let indice = Math.floor(Math.random() * listaAmigos.length);
        let resultado = document.getElementById('resultado');

        resultado.innerHTML += `<li>${listaAmigos[indice]}<li>`;
    }
}


function limpiarCaja(){
    let valorCaja= document.getElementById('amigo').value='';
}

function listadoAmigos(){
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    listaAmigos.forEach(amigo =>{
        lista.innerHTML += `<li>${amigo}</li>`;
    })
}