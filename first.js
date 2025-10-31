let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg"); // make sure this element exists

const drawGame = () => {
    console.log("Game is Draw!!!");
    msg.innerText = "Game is Draw!!!";
    msg.style.backgroundColor = "#081b31";
}

const userScorePara = document.querySelector("#userScore");
const compScorePara = document.querySelector("#computerScore");


const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        console.log("You Win!");
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        computerScore++;
        compScorePara.innerText = computerScore;
        console.log("You Lose!");
        msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const gencomputerChoice = () => {
    const options = ["Rock", "Paper", "Scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const playGame = (userChoice) => {
    console.log("User Choice:", userChoice);

    const compChoice = gencomputerChoice();
    console.log("Computer Choice:", compChoice);

    if (userChoice === compChoice) {
        drawGame();
        return;
    }

    let userWin = true;

    if (userChoice === "Rock") {
        userWin = compChoice === "Paper" ? false : true;
    } else if (userChoice === "Paper") {
        userWin = compChoice === "Scissor" ? false : true;
    } else if (userChoice === "Scissor") {
        userWin = compChoice === "Rock" ? false : true;
    }

    showWinner(userWin, userChoice, compChoice);
}

choices.forEach((choice) => {
    choice.addEventListener("click", function() {
        const choiceId = choice.getAttribute("id");
        playGame(choiceId);
    });
});
