let userScore = 0
let computerScore = 0

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")
const results = document.querySelector(".results")
const userScorepara = document.querySelector("#user")
const computerScorepara = document.querySelector("#computer")
const resetBtn = document.querySelector("#reset")

const gamedraw = () => {
    msg.innerText = "Game Draw. Try Again"
    msg.style.backgroundColor = "#081b31"
    results.style.backgroundColor = "#081b31"

}

const compGenerate = () => {
    const options = ["rock", "paper", "scissors"]
    const randomchoice = Math.floor(Math.random() * 3)
    return options[randomchoice]
}

const showWinner = (userwin, userChoice, compchoice) => {
    if (userwin) {
        userScore = userScore + 1
        userScorepara.innerText = userScore
        msg.innerText = `You Win. Your ${userChoice} beats ${compchoice}`
        msg.style.backgroundColor = "green"
        results.style.backgroundColor = "green"
    }
    else {
        computerScore = computerScore + 1
        computerScorepara.innerText = computerScore
        msg.innerText = `You Lost. ${compchoice} beats your ${userChoice}`
        msg.style.backgroundColor = "red"
        results.style.backgroundColor = "red"
    }
}
const playgame = (userChoice) =>{
    console.log("Userchoice is = ", userChoice)
    const compchoice = compGenerate()
    console.log("computerchoice is = ", compchoice)

    if (userChoice === compchoice){
        gamedraw()
    }
    else{
        let userwin = true
        if (userChoice === "rock") {
            userwin = compchoice === "paper" ? false : true
        }
        else if (userChoice === "paper") {
            userwin = compchoice === "scissors" ? false : true
        }
        else {
            userwin = compchoice === "rock" ? false : true
        }
        showWinner(userwin, userChoice, compchoice)
    }
    
}


choices.forEach((choice) => {
    choice.addEventListener("click" , () => {
        const userChoice = choice.getAttribute("id")
        playgame(userChoice)
    })
})


resetBtn.addEventListener("click", () => {
    userScore = 0
    computerScore = 0
    userScorepara.innerText = userScore
    computerScorepara.innerText = computerScore
    msg.innerText = "Play Your Move"
    msg.style.backgroundColor = "#081b31"
    results.style.backgroundColor = "#081b31"
    

})
