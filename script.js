const board = document.getElementById("board");
const cells = document.querySelectorAll("[data-cell]");
const info = document.getElementById("info");
const restartButton = document.getElementById("restart");

let turn = "X";
let isGameOver = false;

const WIN_COMBINATIONS = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function checkWin(player) {
    return WIN_COMBINATIONS.some(combination => {
        return combination.every(index => {
            return cells[index].textContent === player;
        });
    });
}

function checkDraw() {
    return [...cells].every(cell => cell.textContent !== "");
}

function handleClick(e) {
    const cell = e.target;
    if (cell.textContent !== "" || isGameOver) return;

    cell.textContent = turn;

    if (checkWin(turn)) {
        info.textContent = `${turn} Wins! 🎉`;
        isGameOver = true;
        return;
    }

    if (checkDraw()) {
        info.textContent = "It's a Draw!";
        isGameOver = true;
        return;
    }

    turn = turn === "X" ? "O" : "X";
    info.textContent = `Turn: ${turn}`;
}

cells.forEach(cell => cell.addEventListener("click", handleClick));

restartButton.addEventListener("click", () => {
    cells.forEach(cell => cell.textContent = "");
    turn = "X";
    isGameOver = false;
    info.textContent = `Turn: ${turn}`;
});

info.textContent = `Turn: ${turn}`;
