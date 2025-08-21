let userscore = 0;
let compscore = 0;

const msg = document.querySelector("#msg");
const choices = document.querySelectorAll(".choice");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const resetBtn = document.querySelector("#reset-btn");

const gencompchoice = () => {
    const options = ["rock", "paper", "scissor"];
    const index = Math.floor(Math.random() * 3);
    return options[index];
};

const showwinner = (userwin, userchoice, compchoice) => {
    if (userwin) {
        userscore++;
        userscorepara.innerText = userscore;
        msg.innerText = 'You win!';
        msg.style.backgroundColor = 'green';
    } else {
        compscore++;
        compscorepara.innerText = compscore;
        msg.innerText = 'You lose!';
        msg.style.backgroundColor = 'red';
    }
};

const playgame = (userchoice) => {
    const compchoice = gencompchoice();

    if (userchoice === compchoice) {
        msg.innerText = "It's a draw!";
        msg.style.backgroundColor = "#081b31";
    } else {
        let userwin = true;

        if (userchoice === "paper") {
            userwin = compchoice === "scissor" ? false : true;
        } else if (userchoice === "rock") {
            userwin = compchoice === "paper" ? false : true;
        } else {
            userwin = compchoice === "rock" ? false : true;
        }

        showwinner(userwin, userchoice, compchoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});

// Reset Button Logic
resetBtn.addEventListener("click", () => {
    userscore = 0;
    compscore = 0;
    userscorepara.innerText = 0;
    compscorepara.innerText = 0;
    msg.innerText = "Play your move";
    msg.style.backgroundColor = "aquamarine";
});
