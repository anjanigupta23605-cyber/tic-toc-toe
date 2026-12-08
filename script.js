console.log("Welcome to Tic Tac Toe");

//let music = new Audio("music.mp3");
//let turnS = new Audio("ting.mp3");
//let gameover = new Audio("gameover.mp3");

let turn = "X";

const changeTurn = () => {
    return turn === "X" ? "0" : "X";
};

// Game logic

let boxes = document.getElementsByClassName("box");

Array.from(boxes).forEach(element => {

    let boxtext = element.querySelector(".boxtext");

    element.addEventListener("click", () => {

        if (boxtext.innerText === "") {

            // Put current turn in box
            boxtext.innerText = turn;

            // Change X → 0 or 0 → X
            turn = changeTurn();

            // Update turn on screen
            document.getElementsByClassName("info")[0].innerText =
                "Turn for " + turn;
        }
    });
});