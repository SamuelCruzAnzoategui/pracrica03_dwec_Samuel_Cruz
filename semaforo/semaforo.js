const rojo = document.getElementById('rojo');
const ambar = document.getElementById('ambar');
const verde = document.getElementById('verde');
const play = document.getElementById('play');
const reset = document.getElementById('reset');

let intervalo;
let estado = 0;

play.addEventListener('click', iniciarSemaforo);
reset.addEventListener('click', reiniciarSemaforo);

function iniciarSemaforo() {
    intervalo = setInterval(() => {
        switch (estado) {
            case 0:
                rojo.style.backgroundColor = 'red';
                ambar.style.backgroundColor = '';
                verde.style.backgroundColor = '';
                estado = 1;
                break;
            case 1:
                rojo.style.backgroundColor = '';
                ambar.style.backgroundColor = 'yellow';
                verde.style.backgroundColor = '';
                estado = 2;
                break;
            case 2:
                rojo.style.backgroundColor = '';
                ambar.style.backgroundColor = '';
                verde.style.backgroundColor = 'green';
                estado = 0;
                break;
        }
    }, 1000);
}

function reiniciarSemaforo() {
    clearInterval(intervalo);
    rojo.style.backgroundColor = '';
    ambar.style.backgroundColor = '';
    verde.style.backgroundColor = '';
    estado = 0;
}