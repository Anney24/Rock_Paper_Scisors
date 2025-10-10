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


let humanScore = 0;
let computerScore = 0;
const resultsDiv = document.getElementById("results");
const buttons = document.querySelectorAll("button");


function playRound(humanChoice, computerChoice) {
  // your code here!
    
    
    // Define possible outcomes
    if (humanScore === 5 || computerScore === 5) return;

      let resultMessage = "";

      if (humanChoice === computerChoice) {
        resultMessage = `It's a tie! You both chose ${capitalize(humanChoice)}.`;
      } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
      ) {
        humanScore++;
        resultMessage = `You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}.`;
      } else {
        computerScore++;
        resultMessage = `You lose! ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}.`;
      }
    resultsDiv.innerHTML = `
        <p>${resultMessage}</p>
        <p><strong>Scores</strong> → Human: ${humanScore}, Computer: ${computerScore}</p>
    `;
     // Check for game winner
      if (humanScore === 5 || computerScore === 5) {
        announceWinner();
      }
}

 function announceWinner() {
      let finalMessage = "";
      if (humanScore > computerScore) {
        finalMessage = `<p class="winner">🎉 You are the overall winner!</p>`;
      } else {
        finalMessage = `<p class="loser">💻 Computer wins the game!</p>`;
      }

      resultsDiv.innerHTML += finalMessage;

      // Disable buttons
      buttons.forEach(btn => btn.disabled = true);
    }

    // Event listeners
    document.getElementById("rock").addEventListener("click", () => {
      playRound("rock", getComputerChoice());
    });
    document.getElementById("paper").addEventListener("click", () => {
      playRound("paper", getComputerChoice());
    });
    document.getElementById("scissors").addEventListener("click", () => {
      playRound("scissors", getComputerChoice());
    });


//    // Play 5 rounds
//     for (let i = 1; i <= 5; i++) {
//         console.log(`--- Round ${i} ---`);
//         const humanSelection = getHumanChoice();
//         const computerSelection = getComputerChoice();
//         playRound(humanSelection, computerSelection);
//     }
 
    // Final result
    // console.log("=== Game Over ===");
    // if (humanScore > computerScore) {
    //     console.log("🎉 You are the overall winner!");
    // } else if (computerScore > humanScore) {
    //     console.log("💻 Computer wins the game!");
    // } else {
    //     console.log("🤝 It's a tie game!");
    // }


// Start the game
// playGame();


