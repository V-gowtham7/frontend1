const board = document.getElementById('board');
const statusDiv = document.getElementById('status');
let currentPlayer = 'X';
let cells = Array(9).fill(null);
let gameActive = true;

function createBoard() {
  board.innerHTML = '';
  cells = Array(9).fill(null);
  gameActive = true;
  currentPlayer = 'X';
  statusDiv.textContent = "Player X's turn";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleClick);
    board.appendChild(cell);
  }
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (!cells[index] && gameActive) {
    cells[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    if (checkWinner()) {
      statusDiv.textContent = `Player ${currentPlayer} wins!`;
      gameActive = false;
    } else if (cells.every(cell => cell)) {
      statusDiv.textContent = "It's a draw!";
      gameActive = false;
    } else {
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      statusDiv.textContent = `Player ${currentPlayer}'s turn`;
    }
  }
}

function checkWinner() {
  const winConditions = [
    [0,1,2], [3,4,5], [6,7,8], // Rows
    [0,3,6], [1,4,7], [2,5,8], // Columns
    [0,4,8], [2,4,6]           // Diagonals
  ];
  return winConditions.some(combination => {
    const [a, b, c] = combination;
    return cells[a] && cells[a] === cells[b] && cells[b] === cells[c];
  });
}

function restartGame() {
  createBoard();
}

createBoard();
