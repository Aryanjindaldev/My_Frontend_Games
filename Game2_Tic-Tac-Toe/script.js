
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], 
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8], 
    [2, 4, 6]
]

let game = document.querySelector(".game")
let boxes = document.querySelectorAll("#box")
let resetBtn = document.querySelector("#reset-game")
let newBtn = document.querySelector("#new-game")
let msgContainer = document.querySelector(".winner-msg")
let msg = document.querySelector(".msg")

let turnO = true

let count = 0

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        count++
        if (turnO) {
            box.innerText = "O"
            box.style.fontSize = "70px"
            turnO = false
        }
        else{
            box.innerText = "X"
            box.style.fontSize = "70px"
            turnO = true
        }
        box.disabled = true
        box.style.backgroundColor = "#240086"
        box.style.color = "black"

        checkWinner()
    })
})

const enabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = false
        box.innerText = ""
        msgContainer.classList.add("hide")
        box.style.backgroundColor = "#3c096c"
        count = 0
    }
}

const resetGame = () =>{
    turnO = true
    game.style.marginLeft = "0px"
    enabledBoxes()

}

const disabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = true
    }
}

const checkWinner = (box) => {
    for (let pattern of winPatterns) {
        let pos1val = boxes[pattern[0]].innerText
        let pos2val = boxes[pattern[1]].innerText
        let pos3val = boxes[pattern[2]].innerText

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val)
                return
            } 
        }
    }
    if (count === 9) {
        showDraw()
    }
}

const showDraw = () => {
    if (count === 9){
        msg.innerText = "Match is draw"
        msgContainer.classList.remove("hide")
        disabledBoxes() 
    }
}

const showWinner = (pos1val) => {
    msg.innerText = `Congratulations. Winner is ${pos1val}`
    msgContainer.classList.remove("hide")
    game.style.marginLeft = "100px"
    disabledBoxes()
}


newBtn.addEventListener("click", () => {
    resetGame()
})

resetBtn.addEventListener("click", () => {
    resetGame()
})
