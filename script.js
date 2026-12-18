
// Create a board
let boardArr = [
    "","","",
    "","","",
    "","",""
];

let playerXSymbol = "x";

let playerOSymbol = "o";

let player

let winningcombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

function checkWinner(playerSymbol)
{
    for (let i = 0; i < winningcombinations.length; i++)
    {
        let currentCheckIncrement = 0;
        for (let j = 0; j < 3; j++)
        {
            let currentVal = winningcombinations[i][j];
            
            // playerSymbol has to be either x or o
            if(boardArr[currentVal] === playerSymbol)
            {
                currentCheckIncrement++;
            }
            else
            {
                continue;
            }
    
            if(currentCheckIncrement >=3)
            {
                console.log("X Wins!");
                console.log("Finished with combination: " + (i+1));
                return;
            }
        }
    }
}

// Since our board is a 1D-Array we just need one input
function placeSymbolOnBoard(playerSymbol, index)
{
    boardArr[index] = playerSymbol;

    checkWinner("x");

    console.log(boardArr);
}

// Create logic of each player's turn

// Create logic to check when a player wins or there is a tie

