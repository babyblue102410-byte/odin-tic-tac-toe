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

    const switchTurn = () => {
        currentPlayer = currentPlayer === playerOne ? playerTwo : playerOne;
    };

    const getCurrentPlayer = () => {
        return currentPlayer;
    }

    const playRound = (index) => {
        
        if (gameboard.placeMarker(index, currentPlayer.marker)) {
            switchTurn();
        }
    }

    return { getCurrentPlayer, playRound };
})();

