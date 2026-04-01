let input = document.getElementById("input")

let submit = document.getElementById("submit")

let p = document.getElementById("p")

let password = document.getElementById("password")

submit.addEventListener("click", getMessage);

function getMessage() {
    let typed = input.value;
    p.textContent = typed;
    input.value = "";

    // for password
    passwordCheck()
}

function passwordCheck() {
    let passwordValue = password.value;
    if (passwordValue.length >= 6) {

        alert("Password accepted");
    } else {
        alert("Password too short");
    }
    password.value = ""
}