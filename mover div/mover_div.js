let div1 = document.getElementById("moverDiv");
let body1 = document.getElementById("fondo");
const izquierda = document.getElementById("izquierda");
const derecha = document.getElementById("derecha");
const arriba = document.getElementById("arriba");
const abajo = document.getElementById("abajo");
const centro = document.getElementById("centro");

izquierda.addEventListener("click", moverIzquierda);
derecha.addEventListener("click", moverDerecha);
arriba.addEventListener("click", moverArriba);
abajo.addEventListener("click", moverAbajo);
centro.addEventListener("click", volverCentro);

function moverDerecha() {
    div1.style.left = "800px";
    div1.style.backgroundImage = "url('derecha.png')";
    body1.style.backgroundImage = "url('jungla.jpg')";
}

function moverIzquierda() {
    div1.style.left = "400px";
    div1.style.backgroundImage = "url('izquierda.png')";
    body1.style.backgroundImage = "url('desierto.jpg')";
}

function moverAbajo() {
    div1.style.top = "400px";
    div1.style.backgroundImage = "url('abajo.png')";
    body1.style.backgroundImage = "url('nether.jpg')";
}

function moverArriba() {
    div1.style.top = "100px";
    div1.style.backgroundImage = "url('arriba.png')";
    body1.style.backgroundImage = "url('montaña.jpg')";
}

function volverCentro() {
    div1.style.left = "45%";
    div1.style.top = "40%";
    div1.style.backgroundImage = "url('centro.png')";
    body1.style.backgroundImage = "url('bosque.jpg')";
}