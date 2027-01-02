const title = document.querySelector(".rps_title")
const choiceButtons = document.querySelectorAll(".rps_icon button")
const opponentChoice = document.querySelector(".rps_enemy")
const result = document.querySelector(".rps_result")
const score = document.querySelector("#score")

const myScoreDisplay = score.children[0]
const opponentScoreDisplay = score.children[1]

let rps = ["rock", "paper", "scissor"];

let game = false
let opponentScore = 0
let myScore = 0
let count = 0

function rpsMain(i) {
  const randomNum = Math.floor(Math.random() * 3)
  const opponent = rps[randomNum]
  let result = ""
  
  if(i === opponent){
    result = "Draw"
  }
  else if(
    (i === "rock" && opponent === "scissor") ||
    (i === "paper" && opponent === "rock") ||
    (i === "scissor" && opponent === "paper")
  ) {
    myScore++
    result = "You Win"
  }
  else {
    opponentScore++
    result = "Opponent Win"
  }
  
  return [randomNum, result]
}

function winner() {
  if(myScore < opponentScore) {
    return "opponent"
  } else if(opponentScore === myScore) {
    return "Draw"
  } else {
    return "you"
  }
}

choiceButtons.forEach((b, i) => {
  b.addEventListener("click", () => {
    if(game) return
    
    const opponentPick = rpsMain(rps[i]);
    const clonedButton = choiceButtons[opponentPick[0]].cloneNode(true)
    
    const label = document.createElement("h3")
    label.textContent = `You Opponent Pick a ${rps[opponentPick[0]]}`

    const resultLabel = document.createElement("h3")
    resultLabel.textContent = opponentPick[1]

    opponentChoice.replaceChildren(label, clonedButton, resultLabel)
    console.log(opponentPick);
    
    myScoreDisplay.textContent = `Your Current Score : ${myScore}`
    opponentScoreDisplay.textContent = `Opponents Current Score : ${opponentScore}`
    count++

    if(count === 5) {
      game = true
      showResult()
    }
  })
});

function showResult() {
  let r = document.createElement("h1")
  r.textContent = `The winner of this battle is ${winner()}`

  let tryAgain = document.createElement("button")
  tryAgain.textContent = "Try Again?"

  tryAgain.addEventListener("click", () => {
    opponentScore = 0
    myScore = 0
    count = 0
    game = false

    myScoreDisplay.textContent = `Your Current Score : ${myScore}`
    opponentScoreDisplay.textContent = `Opponents Current Score : ${opponentScore}`

    result.removeChild(tryAgain)
    result.removeChild(r)
    opponentChoice.textContent = ""
  })
  result.appendChild(r)
  result.appendChild(tryAgain)
}
