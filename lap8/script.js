let paragraph = document.getElementById("p")
let add = document.getElementById("Add")
let input = document.getElementById("userInput")
let fruits = []

add.addEventListener("click", addItem)

function addItem() {
    let newFruits = input.value;
    fruits.push(newtask);
    paragraph.textContent = fruits;
}