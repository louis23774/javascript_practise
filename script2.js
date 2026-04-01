let increase = document.getElementById("increase")
let decrease = document.getElementById("decrease")
let mainHeading = document.getElementById("main-heading")
let reset = document.getElementById("reset")
let count = 0;


increase.addEventListener("click", increaseCount);
decrease.addEventListener("click", decreaseCount);
reset.addEventListener("click", resetCount);


function increaseCount() {
    count++;
    mainHeading.textContent = count;
}

function decreaseCount() {
    count--;
    mainHeading.textContent = count;
}

function resetCount() {
    count = 0;
    mainHeading.textContent = count;
}