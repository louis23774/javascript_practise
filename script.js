// Arrow functions //
let myName = `Louis
I am a boy.
I am a student`;
let greeting = `Hello  ${myName}`;
console.log(greeting);

// Array //

const fruits = ["apple", "banana", "mango"];
console.log(fruits[0]);
console.log(fruits.at(1))
console.log(fruits.concat([]))
fruits.push("orange")
console.log(fruits);
fruits.pop()
console.log(fruits)
fruits.length;
console.log(fruits)

// Object //
const person = {
    name: "john",
    age: 30,
    greet: function() {
        console.log("Hello!");
    }
}
console.log(person.name);
console.log(person.greet());




let mainHeading = document.getElementById("main-heading")
console.log(mainHeading);
let para = document.querySelector(".para")
console.log(para)

mainHeading.textContent = "Hello to all"

para.textContent = "hello"


mainHeading.style.fontSize = "30px"

let btn = document.getElementById("btn")

console.log(btn)

btn.addEventListener("click", myClicks);

function myClicks() {
    mainHeading.style.color = "#23ff34"
}
let btw = document.getElementById("btw")
console.log(btw)
btw.addEventListener("click", myClick);

function myClick() {
    alert("Button clicked")
}

// Counter

let myButton = document.getElementById("count");
let myPara = document.getElementById("counter");
let count = 0;

myButton.addEventListener("click", increaseNum);



function increaseNum() {
    count++;
    myPara.textContent = count;
}