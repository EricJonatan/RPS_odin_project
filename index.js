const title = document.querySelector(".rps_title")
const choiceButtons = document.querySelectorAll(".rps_icon button")
const opponentChoice = document.querySelector(".rps_enemy")
const result = document.querySelector(".rps_result")
const score = document.querySelector("#score")

const myScoreDisplay = score.children[0]
const opponentScoreDisplay = score.children[1]

let rps = ["rock", "paper", "scissor"];

let game = true
let opponentScore = 0
let myScore = 0
let count = 0

function rpsMain(i) {
  let opponent = ""

  let randomNum = Math.floor(Math.random() * 3)
  opponent = rps[randomNum]
  
    if(i === opponent) {
      return "the same answer as you : Draw"
    }
    else if(i === "rock" && opponent === "scissor") {
    myScore++
  } else if(i === "paper" && opponent === "rock") {
    myScore++
  } else if(i === "scissor" && opponent === "paper") {
    myScore++
  } else {
    opponentScore++
  }
  
  return opponent
}

function winner() {
  if(opponentScore < myScore) {
    return "opponent's win"
  } else if(opponentScore === myScore) {
    return "Draw"
  } else {
    return "you're win"
  }
}

choiceButtons.forEach((b, i) => {
  b.addEventListener("click", () => {
    if(count >= 5) {
      game = true
      return;
    }

    opponentChoice.textContent = `your enemy picked ${rpsMain(rps[i])}`
    myScoreDisplay.textContent = `Your Current Score : ${myScore}`
    opponentScoreDisplay.textContent = `Opponents Current Score : ${opponentScore}`
    count++
  })
});



if(!game) {
  let r = document.createElement("h1")
  r.textContent = `The result of this battle is ${winner()}`

  let tryAgain = document.createElement("button")
  tryAgain.textContent = "Try Again?"

  result.appendChild(r, tryAgain)
}


