let para = document.querySelector("#para")
console.log(para)

let btn = document.getElementById("btn")

console.log(btn)

let mycolor = ["red", "blue", "orange", "violet", "yellow"]

btn.addEventListener("click", changeColor);

function changeColor() {
    let r = Math.random() * 256;
    let g = Math.random() * 256;
    let b = Math.random() * 256;


    para.style.backgroundColor = `rgb(${r},${g},${b})`;
}