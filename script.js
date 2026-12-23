
let humanChoice = prompt ("Choose rock, paper, or scissors:");
let choices = ["rock", "paper", "scissors"];
let computerChoice = choices [Math.floor(Math.random()*3)];
 console.log("You choose:" + humanChoice);
 console.log("Computer chose:" + computerChoice);

let randomNumber = Math.floor(Math.random() * 100) + 1;
      console.log(randomNumber);
      const getHumanchoice = document.querySelector(".getHumanchoice"); //stage 3?
      const lastResult = document.querySelector(".lastResult");
      const rockPaperScissors = document.querySelector(".rock-paper-scissors");
      const playerSubmit = document.querySelector(".playerChoice");
      const choiceField = document.querySelector(".choiceField");
      console.log(rock-paper-scissors);
      let guessCount = 1;
      let resetButton;

      function checkChoice() {
        const userChoice = Number(guessField.value);
        if (choiceCount === 1) { // is this really equal to 1?
          choice.textContent = "Previous choices: ";
        }
        choice.textContent += userChoice + " ";

        if (playerchoice === randomNumber) { //edit randomNumber?
          lastResult.textContent = "Congratulations! You won!";
          lastResult.style.backgroundColor = "green";
          rockPaperScissors.textContent = "";
          setGameOver();
        } else if (guessCount === 5) { // how to set the parameters? this seems to be the last maximum numer to lose to a computer
          lastResult.textContent = "!!!GAME OVER!!!";
          setGameOver();
        } else {
          lastResult.textContent = "Wrong!";
          lastResult.style.backgroundColor = "red";
          if (userGuess < randomNumber) {
            rockPaperScissors.textContent = "Nice try!";
          } else if (userGuess > randomNumber) {
            rockPaperScissors.textContent = "Try again!";
          }
        }

        guessCount++;
        guessField.value = "";
        guessField.focus();
      }
      guessSubmit.addEventListener("click", checkGuess);

      function setGameOver() {
        choiceField.disabled = true;
        choiceSubmit.disabled = true;
        resetButton = document.createElement("button");
        resetButton.textContent = "Start new game";
        document.body.appendChild(resetButton);
        resetButton.addEventListener("click", resetGame);
      }

      function resetGame() {
        choiceCount = 1;

        const resetParas = document.querySelectorAll(".resultParas p");
        for (const resetPara of resetParas) {
          resetPara.textContent = "";
        }
        resetButton.parentNode.removeChild(resetButton);

        choiceField.disabled = false;
        choiceSubmit.disabled = false;
        choiceField.value = "";
        choiceField.focus();

        lastResult.style.backgroundColor = "white";

        randomNumber = Math.floor(Math.random() * 100) + 1; // should a number be equivalent to something?
        console.log(randomNumber);
      }