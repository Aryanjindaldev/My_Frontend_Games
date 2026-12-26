let remainingAttempts = 10
const checkBtn = document.querySelector("#check")
const previousBorder = document.querySelector(".previous-guess-border")
const previousGuesspara = document.querySelector("#previous")
const gameResult = document.querySelector(".game-result")
const msg = document.querySelector("#msg")
const userInput = document.querySelector("#input")
const remainingAttemptspara = document.querySelector("#remain")
const resetbtn = document.querySelector("#reset")
const newBtnBorder = document.querySelector(".new-border")
const newgameBtn = document.querySelector("#new")
const guessNo = Number(userInput.value)
const inputBorder = document.querySelector(".input-border")

let randomNo = Math.floor((Math.random() * 100) + 1)

const checkGuess =  (guessNo, randomNo) => {
    if (userInput.value.trim() !== "")
        if (guessNo === randomNo){
            msg.innerText = "You got it right"
            diabled()
            newBtnBorder.classList.remove("hide")
        }
        else if (guessNo > 100 || guessNo <= 0) {
            msg.innerText = "Guess between 1 to 100"
            changeGuess(guessNo)
            remaining()
            resetInput()
        }
        else if (guessNo > randomNo) {
            msg.innerText = "Guess a Low no."
            changeGuess(guessNo)
            remaining()
            resetInput()
            // msg.style.backgroundColor = "#8b5cf6"
        }
        else {
            msg.innerText = "Guess a High no."
            changeGuess(guessNo)
            remaining()
            resetInput()
        }
        if (remainingAttempts === 0) {
            msg.innerText = "You Lose"
            diabled()
            newBtnBorder.classList.remove("hide")
        }
} 

const diabled = () => {
    userInput.disabled = true
    checkBtn.disabled = true
    checkBtn.style.color = "black"
    resetbtn.disabled = true
    resetbtn.style.color = "black"
    checkBtn.style.backgroundColor = "#8b5cf6"
    resetbtn.style.backgroundColor = "#8b5cf6"
}

const remaining = () => {
    remainingAttempts--
    remainingAttemptspara.innerText = remainingAttempts
}

const changeGuess =  (guessNo) => {
    let previousAttempt = guessNo
    previousGuesspara.innerText = previousAttempt
}

resetbtn.addEventListener("click", () => {
    previousBorder.classList.add("hide")
    gameResult.classList.add("hide")
    remainingAttempts = 10
    randomNo = Math.floor((Math.random() * 100) + 1)
    remainingAttemptspara.innerText = remainingAttempts
})

newgameBtn.addEventListener("click", () => {
    previousBorder.classList.add("hide")
    gameResult.classList.add("hide")
    newBtnBorder.classList.add("hide")
    resetInput()
    randomNo = Math.floor((Math.random() * 100) + 1)
    userInput.disabled = false
    checkBtn.disabled = false
    resetbtn.diabled = false
    remainingAttempts = 10
    remainingAttemptspara.innerText = remainingAttempts
})


const resetInput = () => {
    userInput.value = ""
}


checkBtn.addEventListener("click", () => {
    previousBorder.classList.remove("hide")
    gameResult.classList.remove("hide")
    let guessNo = Number(userInput.value)
    checkGuess(guessNo, randomNo)
})
