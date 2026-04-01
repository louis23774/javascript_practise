let form = document.querySelector("form")
let input = document.querySelector("input")
let list = document.querySelector("ul")


form.addEventListener("submit", function(event) {
    event.preventDefault()

    let taskText = input.value;

    if (taskText === "") {
        return
    }


    let li = document.createElement("li")


    let checkbox = document.createElement("input")
    checkbox.type = "checkbox"


    checkbox.addEventListener("change", function() {
        if (checkbox.checked) {
            li.style.textDecoration = "line-through"
        } else {
            li.style.textDecoration = "none"
        }
    })


    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"

    deleteBtn.addEventListener("click", function() {
        list.removeChild(li)
    })


    let text = document.createTextNode(" " + taskText + " ")


    li.appendChild(checkbox)
    li.appendChild(text)
    li.appendChild(deleteBtn)


    list.appendChild(li)

    input.value = ""
})