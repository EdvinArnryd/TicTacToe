const container = document.querySelector(".container");
const gameState = document.querySelector(".gameState");
const resetButton = document.querySelector(".reset");

// Create a board
let boardArr = [
    " "," "," ",
    " "," "," ",
    " "," "," "
];

let playerX = "X";

let playerO = "O";

let currentPlayer = playerX;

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

function checkWinner()
{
    for (let i = 0; i < winningcombinations.length; i++)
    {
        let currentCheckIncrement = 0;
        for (let j = 0; j < 3; j++)
        {
            let currentVal = winningcombinations[i][j];
            
            // playerSymbol has to be either x or o
            if(boardArr[currentVal] === currentPlayer)
            {
                currentCheckIncrement++;
            }
            else
            {
                continue;
            }
    
            if(currentCheckIncrement >=3)
            {
                gameState.textContent = currentPlayer + " Wins!";
                return;
            }
        }
    }
}

function ChangePlayer()
{
    let newPlayer = currentPlayer === playerX ? playerO : playerX;
    currentPlayer = newPlayer;


    gameState.textContent = currentPlayer + "'s turn";
}

// Since our board is a 1D-Array we just need one input
function placeSymbol(index)
{
    boardArr[index] = currentPlayer;

    ChangePlayer();
    checkWinner();
}

function InstantiateTiles()
{
    for(let i = 0; i < boardArr.length; i++)
    {
        let tile = document.createElement("div");

        tile.className = i;

        tile.addEventListener("click", () => {
            if(tile.textContent !== "")
            {
                return;
            }
            else
            {
                tile.textContent = currentPlayer;
                placeSymbol(Number(tile.className));
            }
        })

        container.append(tile);
    }
}

function ResetBoard()
{
    boardArr.fill(" ");

    const allTiles = container.getElementsByTagName("*");

    for(let i = 0; i < allTiles.length; i++)
    {
        allTiles[i].textContent = "";
    }

    gameState.textContent = "Game was reset";
}

resetButton.addEventListener("click", ResetBoard);

InstantiateTiles();