function rpsS (choice = [pChoice1, pChoice2, pChoice3]) {
  let rps = ["rock", "paper", "scissor"];
  let score = 0
  let eScore = 0
  let opponent = [];

  for(let i = 0; i < 5; i++) {
    
    let randomNum = Math.floor(Math.random() * 3)
    opponent.push(rps[randomNum])
    if(choice[i] === "paper") {
      console.log(`your choice for round ${i + 1} is paper`)
    } else if(choice[i] === "scissor") {
      console.log(`your choice for round ${i + 1} is scissor`) 
    } else if(choice[i] === "rock") {
      console.log(`your choice for round ${i + 1} is rock`)
    } else {
      console.log("Error because the choice is not rock/paper/scissor")
      return
    }
    console.log(`opponents choice for round ${i + 1} is ${opponent[i]}`)
    if(choice[i] === opponent[i]) {
      console.log("*DRAW!*");
    } else if(choice[i] === "paper" && opponent[i] === "rock") {
      console.log("*Player Wins!*");
      score++
    } else if(choice[i] === "scissor" && opponent[i] === "paper") {
      console.log("*Player Wins!*");
      score++
    } else if(choice[i] === "rock" && opponent[i] === "scissor") {
      console.log("*Player Wins!*");
      score++
    } else {
      console.log("*Opponent Wins!*")
      eScore++
      }
    
    
    
  }
  if(score > eScore) {
      console.log("Winner = Player");
    } else if(score === eScore) {
      console.log("Winner = None");
    } else console.log("Winner = Opponents");
}


rpsS(["rock", "paper", "paper", "rock", "scissor"])
