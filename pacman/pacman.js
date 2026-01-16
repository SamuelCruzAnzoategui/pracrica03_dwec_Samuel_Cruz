const pacman = document.getElementById("pacman");
const azul = document.getElementById("azul");
const rojo = document.getElementById("rojo");
const rosa = document.getElementById("rosa");
const amarillo = document.getElementById("amarillo");
const boton = document.getElementById("boton");

amarillo.addEventListener("mouseover", moverAmarillo);
azul.addEventListener("mouseover", moverAzul);
rosa.addEventListener("mouseover", moverRosa);
rojo.addEventListener("mouseover", moverRojo);
boton.addEventListener("click", reiniciar);

function moverAmarillo() {
    pacman.style.top = "65%";
    pacman.style.left = "61%";
    amarillo.style.visibility = "hidden";
}

function moverAzul() {
    pacman.style.top = "20%";
    pacman.style.left = "61%"
    azul.style.visibility = "hidden";
}

function moverRosa() {
    pacman.style.top = "65%";
    pacman.style.left = "35%";
    rosa.style.visibility = "hidden";
}

function moverRojo() {
    pacman.style.top = "20%";
    pacman.style.left = "35%";
    rojo.style.visibility = "hidden";
}

function reiniciar() {
    rojo.style.visibility = "visible";
    azul.style.visibility = "visible";
    amarillo.style.visibility = "visible";
    rosa.style.visibility = "visible";
    pacman.style.top = "42%";
    pacman.style.left = "35%";
}