const folio = document.getElementById("folio");
const boton = document.getElementById("borrar");

document.addEventListener("keydown", escribir);
boton.addEventListener("click", borrar);

function escribir(e) {
    folio.innerHTML += e.key;
}

function borrar() {
    folio.innerHTML = "";
}