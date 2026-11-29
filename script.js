const gameboard = (() => {
    const cells = new Array(9).fill("");

    const getCells = () => {
        return cells;
    }

    const placeMarker = (index, marker) => {
        if (cells[index] === "") {
            cells[index] = marker;
            return true;
        }
        return false;
    }

    const resetBoard = () => {
        cells.fill("");
    }
    return {getCells, placeMarker, resetBoard};
})();

const createPlayer = (name, marker) => {
    return { name, marker };
}

const gameController = (() => {
    const playerOne = createPlayer("Player 1", "X");
    const playerTwo = createPlayer("Player 2", "O");
    let currentPlayer = playerOne;
    let gameOver = false;

    const switchTurn = () => {
        currentPlayer = currentPlayer === playerOne ? playerTwo : playerOne;
    };

    const getCurrentPlayer = () => {
        return currentPlayer;
    }

    const playRound = (index) => {
        if (gameOver) {
            return;
        }

        if (gameboard.placeMarker(index, currentPlayer.marker)) {
            if (checkWinner()) {
                console.log(`${currentPlayer.name} wins!`)
                gameOver = true;
                return;
            }

            if (checkTie()) {
                console.log("Cat's Game!")
                gameOver = true;
                return;
            }

            switchTurn();
        }
    }

    const winningCombinations = [[0, 1 , 2], [3, 4 ,5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

    const checkWinner = () => {
        const board = gameboard.getCells();

        for (const combination of winningCombinations) {
            if (board[combination[0]] !== "" && board[combination[0]] === board[combination[1]] && board[combination[0]] === board[combination[2]]) {
                return true;
            }
        }

        return false;
    }

    const checkTie = () => {
        const board = gameboard.getCells();

        return !board.includes("");
    }

    const restartGame = () => {
        gameboard.resetBoard();
        currentPlayer = playerOne;
        gameOver = false;
    }

    return { getCurrentPlayer, playRound, restartGame, checkWinner, checkTie };
})();   

const displayController = (() => {
    const gameboardDisplay = document.querySelector(".game-board");
    const statusDisplay = document.querySelector(".game-status");
    const resetButton = document.querySelector(".reset-btn")

    const renderBoard = () => {
        const board = gameboard.getCells();

        gameboardDisplay.replaceChildren();

        for (let i = 0; i < board.length; i++) {
            const cell = document.createElement("button");
            cell.textContent = board[i];
            if (board[i] !== "") {
                cell.classList.add(board[i].toLowerCase());
            }
        
            gameboardDisplay.appendChild(cell);

            cell.addEventListener('click', () => {
                gameController.playRound(i);
                renderBoard();
                renderStatus();
            })
        }
    }

    const renderStatus = () => {
        const player = gameController.getCurrentPlayer();

        if (gameController.checkWinner()) {
            statusDisplay.textContent = `${player.name} wins!`
        } else if (gameController.checkTie()) {
            statusDisplay.textContent = "Cat's Game!"
        } else {
            statusDisplay.textContent = `${player.name}'s turn (${player.marker})`;
            }
        }
    
    resetButton.addEventListener('click', () => {
        gameController.restartGame();
        renderBoard();
        renderStatus();
    })

    return { renderBoard, renderStatus };
})();

displayController.renderBoard();
displayController.renderStatus();