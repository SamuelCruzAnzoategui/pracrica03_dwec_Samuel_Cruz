document.addEventListener("keydown", manejarTecla);
document.addEventListener("keyup", manejarTecla);
document.addEventListener("mousemove", manejarRaton);
const aKey = document.getElementById("a");
const sKey = document.getElementById("s");
const dKey = document.getElementById("d");
const x = document.getElementById("x");
const y = document.getElementById("y");

function manejarTecla(e) {
    if (e.type == "keydown") {
        switch(e.key) {
            case "a" :
                aKey.style.backgroundColor = "red";
                break;
            case "s" :
                sKey.style.backgroundColor = "green";
                break;
            case "d" :
                dKey.style.backgroundColor = "blue";
                break;
        }
    } else if (e.type == "keyup") {
        aKey.style.backgroundColor = "";
        sKey.style.backgroundColor = "";
        dKey.style.backgroundColor = "";
    }
}

function manejarRaton(e) {
    x.innerHTML = "Coordenada x: " + e.clientX;
    y.innerHTML = "Coordenada y: " + e.clientY;
}