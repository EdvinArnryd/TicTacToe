const container = document.querySelector(".container");
const gameState = document.querySelector(".gameState");
const resetButton = document.querySelector(".reset");

function CreatePlayer(name, symbol)
{
    return {
        name,
        symbol
    };
}

const playerX = CreatePlayer("Player X", "X");
const playerO = CreatePlayer("Player O", "O");

function GameBoard()
{
    const boardArr = [
            " "," "," ",
            " "," "," ",
            " "," "," "
        ];

    function getBoard() {
        return boardArr;
    }

    function placeSymbol(index, symbol)
    {
        if(boardArr[index] !== " ") {
            return false;
        }

        boardArr[index] = symbol;
        return true;
    }

    function ResetBoard()
    {
        boardArr.fill(" ");

        /*
        const allTiles = container.getElementsByTagName("*");

        for(let i = 0; i < allTiles.length; i++)
        {
            allTiles[i].textContent = "";
        }

        gameState.textContent = "Game was reset";
        */
    }

    return {
        getBoard,
        placeSymbol,
        ResetBoard
    };
}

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



resetButton.addEventListener("click", ResetBoard);

InstantiateTiles();