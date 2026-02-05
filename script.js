const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const human = "X";
const ai = "O";

const winConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", humanMove));

function humanMove() {
    const index = this.getAttribute("data-index");

    if (board[index] !== "" || !gameActive) return;

    makeMove(index, human);

    if (gameActive) {
        setTimeout(aiMove, 500); // small delay for realism 🤖
    }
}

function aiMove() {
    let emptyCells = board
        .map((val, index) => val === "" ? index : null)
        .filter(v => v !== null);

    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    makeMove(randomIndex, ai);
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;

    if (checkWinner(player)) {
        statusText.textContent = player === human ? "You win 🎉" : "Computer wins 🤖";
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a draw 😐";
        gameActive = false;
        return;
    }

    statusText.textContent = player === human ? "Computer's turn 🤖" : "Your turn (X)";
}

function checkWinner(player) {
    return winConditions.some(condition =>
        condition.every(index => board[index] === player)
    );
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.textContent = "Your turn (X)";
    cells.forEach(cell => cell.textContent = "");
}
