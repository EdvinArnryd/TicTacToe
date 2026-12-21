const container = document.querySelector(".container");
const gameState = document.querySelector(".gameState");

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
                console.log("X Wins!");
                gameState.textContent = currentPlayer + " Wins!";
                console.log("Finished with combination: " + (i+1));
                return;
            }
        }
    }
}

function ChangePlayer()
{
    let newPlayer = currentPlayer===playerX ? playerO : playerX;
    currentPlayer = newPlayer;
}

// Since our board is a 1D-Array we just need one input
function placeSymbol(index)
{
    boardArr[index] = currentPlayer;

    DrawBoard();
    checkWinner();
    ChangePlayer();
}

// Create logic of each player's turn

// Create logic to check when a player wins or there is a tie

function DrawBoard()
{
    console.log("Drawing the Board");

    for(let i = 0; i < 9; i+=3)
    {
        console.log(boardArr[0+i] + "|" + boardArr[1+i] + "|" + boardArr[2+i]);
    }
}

/*
function StartGame()
{
    console.log("!-------------------!")
    console.log("!--- GAME STARTS ---!")
    console.log("!-------------------!")
    console.log("Use the 'placeSymbolOnBoard()' function to play.")
    console.log("Player " + currentPlayer + " starts.");
    DrawBoard();
}

StartGame();
*/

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
                boardArr[Number(tile.className)] = currentPlayer;
                placeSymbol();
            }
        })

        container.append(tile);
    }
}

InstantiateTiles();