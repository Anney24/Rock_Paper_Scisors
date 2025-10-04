function getComputerChoice(){
    let computerChoice = Math.random();
    if(computerChoice <= 0.33){
        return "rock";
    }
    else if(computerChoice <= 0.66){
        return "paper";
    }
    else{
        return "scissors";
    }
}

function getHumanChoice(){
    let humanChoice = prompt( "Enter rock, paper, or scissors:","rock,paper,scissors")
    return humanChoice = humanChoice.toLowerCase();
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}


function playGame() {

let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice, computerChoice) {
  // your code here!
    
    
    // Define possible outcomes
    if (humanChoice === computerChoice) {
        console.log(`It's a tie! You both chose ${capitalize(humanChoice)}.`);
        return;
    }
    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log(`You win! ${(humanChoice)} beats ${capitalize(computerChoice)}.`);
    } 
    else {
        computerScore++;
        console.log(`You lose! ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}.`);
    }
    console.log(`Scores -> Human: ${humanScore}, Computer: ${computerScore}`);
}




   // Play 5 rounds
    for (let i = 1; i <= 5; i++) {
        console.log(`--- Round ${i} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    // Final result
    console.log("=== Game Over ===");
    if (humanScore > computerScore) {
        console.log("🎉 You are the overall winner!");
    } else if (computerScore > humanScore) {
        console.log("💻 Computer wins the game!");
    } else {
        console.log("🤝 It's a tie game!");
    }
}

// Start the game
playGame();


