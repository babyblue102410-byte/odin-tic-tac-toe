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

