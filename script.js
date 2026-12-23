console.log("My Javascript file is running!");

let choices = ["rock", "paper", "scissors"];

let humanScore = 0;
let computerScore = 0;

while (humanScore < 5 && computerScore < 5) {
 let humanChoice = prompt("Choose rock, paper, or scissors:")
 if (humanChoice === null) {
   break;
}
 
 humanChoice = humanChoice.toLowerCase().trim();

let computerChoice = choices [Math.floor(Math.random()*3)];

console.log ("You chose: " + humanChoice);
console.log ("The computer chose: " + computerChoice);

if (humanChoice === computerChoice) {
console.log("It's a tie");
} else if (
 (humanChoice === "rock" && computerChoice === "scissors")  ||
 (humanChoice === "paper" && computerChoice === "rock")  ||
 (humanChoice === "scissors" && computerChoice === "paper")  
) {
 console.log("You win!");
 humanScore++;
} else if (
 humanChoice === "rock" ||
 humanChoice === "paper" ||
 humanChoice === "scissors"
)
{
 console.log("You lose!");
 computerScore++;
} else {
 console.log ("Invalid choise. No point awarded.");
}

console.log("Human score: " + humanScore);
console.log ("Computwe score: " + computerScore);

if (humanScore === 5) {
 console.log("You are the ultimate winner!");
} else  if (computerScore === 5) {
 console.log("The computer is the ultimate winner!");
} else {
 console.log("The game was continues!");
}
}