let remainingAttempts = 10
const main = document.querySelector("main")
const checkBtn = document.querySelector("#check")
const previousBorder = document.querySelector(".previous-guess-border")
const previousGuesspara = document.querySelector("#previous")
const gameResult = document.querySelector(".game-result")
const hint = document.querySelector("#hint")
const userInput = document.querySelector("#input")
const remainingAttemptspara = document.querySelector("#remain")
const resetbtn = document.querySelector("#reset")
const newBtnBorder = document.querySelector(".new-border")
const newgameBtn = document.querySelector("#new")
const guessNo = Number(userInput.value)
const winnerMsg = document.querySelector(".winner-msg")
const msg = document.querySelector("#msg")
const inputBorder = document.querySelector(".input-border")

let randomNo = Math.floor((Math.random() * 100) + 1)

const checkGuess =  (guessNo, randomNo) => {
    if (userInput.value.trim() !== "")
        if (guessNo === randomNo){
            hint.innerText = "You got it right"
            diabled()
            showWinner()
            newBtnBorder.classList.remove("hide")
        }
        else if (guessNo > 100 || guessNo <= 0) {
            hint.innerText = "Guess between 1 to 100"
            changeGuess(guessNo)
            remaining()
            resetInput()
        }
        else if (guessNo > randomNo) {
            hint.innerText = "Guess a Low no."
            changeGuess(guessNo)
            remaining()
            resetInput()
            // msg.style.backgroundColor = "#8b5cf6"
        }
        else {
            hint.innerText = "Guess a High no."
            changeGuess(guessNo)
            remaining()
            resetInput()
        }
        if (remainingAttempts === 0) {
            hint.innerText = "You Lose"
            diabled()
            showWinner()
            msg.innerText = "You Lose!!!"
            newBtnBorder.classList.remove("hide")
        }
} 


const showWinner = () => {
    winnerMsg.classList.remove("hide")
    msg.innerText = "Congratulations. You got it right!!!"
    main.style.marginBottom = "3rem"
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
    winnerMsg.classList.add("hide")
    remainingAttempts = 10
    main.style.marginBottom = "0"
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
    resetbtn.disabled = false
    remainingAttempts = 10
    main.style.marginBottom = "0"
    remainingAttemptspara.innerText = remainingAttempts
    winnerMsg.classList.add("hide")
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
