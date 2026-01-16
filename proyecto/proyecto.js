const texto = document.getElementById("contador");
const div = document.getElementById("target");
const body = document.getElementById("asdf");
const codigo = document.getElementById("codigo");
let contador = 0;

div.addEventListener("mouseover", cuenta);
body.addEventListener("mouseout", salir);

function cuenta() {
    contador++;
    texto.innerHTML = "Has entrado " + contador + " veces";
    if (contador % 10 == 0) {
        alert("Diez");
    }
}

function colorAleatorio() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return "rgb(" + r + ", " + g + ", " + b + ")";
}

function salir() {
    color = colorAleatorio();
    body.style.backgroundColor = color;
    codigo.innerHTML = "Código de color: " + color;
}