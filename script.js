const drawButton = document.querySelector(".draw-button")



function chooseNumber() {
    const min = Math.ceil(document.querySelector("#min-number").value)
    const max = Math.floor(document.querySelector("#max-number").value)

    const result = Math.floor(Math.random() * (max - min + 1)) + min;

    alert(result)

}



drawButton.addEventListener("click", chooseNumber)