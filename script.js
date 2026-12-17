
// Create a board
let boardArr = [
    "","","x",
    "","x","",
    "x","",""
];

let player1Symbol = "x";

let player2Symbol = "o";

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
            if(boardArr[currentVal] === "x")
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

    console.log("Next turn.");
}


// Create logic of each player's turn

// Create logic to check when a player wins or there is a tie

