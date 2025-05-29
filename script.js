const drawButton = document.querySelector(".draw-button")



function chooseNumber() {
    const min = Math.ceil(document.querySelector("#min-number").value)
    const max = Math.floor(document.querySelector("#max-number").value)
    const textResult = document.querySelector("p")

    if (min >= max) {
        alert("O número mínimo deve ser MENOR que o máximo.")
        return
    } else {
        const result = Math.floor(Math.random() * (max - min + 1)) + min;
        textResult.innerHTML = "Resultado:" + result

        alert(result)
    }


}

drawButton.addEventListener("click", chooseNumber)