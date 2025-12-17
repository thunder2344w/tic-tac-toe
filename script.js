let boxes = document.querySelectorAll(".box")
let resetbtn = document.querySelector(".reset-btn");
let msgcontanier = document.querySelector(".msg-contanier");
let msg = document.querySelector(".msg");

let turn0 = true;
let count = 0;

const winner_pattern = [[0, 1, 2], [0, 3, 6], [0, 4, 8], [1, 4, 7], [2, 4, 6], [2, 5, 8], [3, 4, 5], [6, 7, 8]];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0 === true) {
            box.innerText = "O";
            turn0 = false;
        } else {
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;

        count++;

        let isWinner = check_winner();
        
        if(count === 9 && !isWinner){
            gamedraw();
        }

    });
});

const resetgame = () => {
    turn0 = true;
    count = 0;
    enableBoxes();
    msgcontanier.classList.add("hide");
}

const gamedraw = () => {
    msg.innerText = `Draw`;
    msgcontanier.classList.remove("hide");
    disabledBoxes();
}

const disabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    msg.innerText = `congratulation, winner is ${winner}`;
    msgcontanier.classList.remove("hide");
    disabledBoxes();
}

const check_winner = () => {
    for (let pattern of winner_pattern) {
        let position1 = boxes[pattern[0]].innerText;
        let position2 = boxes[pattern[1]].innerText;
        let position3 = boxes[pattern[2]].innerText;


        if (position1 !== "" && position2 !== "" && position3 !== "") {
            if (position1 === position2 && position2 === position3) {
                showWinner(position1);
                return true;
            }
        }
    }
}

resetbtn.addEventListener("click", resetgame);