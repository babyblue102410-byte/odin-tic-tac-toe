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

gameboard.placeMarker(4, "X");
gameboard.placeMarker(2, "O");
console.log([...gameboard.getCells()]);

gameboard.resetBoard();
console.log([...gameboard.getCells()]);