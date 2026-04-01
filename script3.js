let dark = document.getElementById("dark");

let light = document.getElementById("light");

dark.addEventListener("click", changeToDark);

light.addEventListener("click", changeTolight);

function changeToDark() {
    document.body.style.backgroundColor = "black";

    document.body.style.color = "white";
}


function changeTolight() {
    document.body.style.backgroundColor = "white";

    document.body.style.color = "black";
}