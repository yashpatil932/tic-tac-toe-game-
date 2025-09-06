let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-game");
let newGameBtn = document.querySelector("#restart");
let msgContainer = document.querySelector(".msg-container");  

let turn = true; // player X = false, player O = true
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];


const resetGame = () => {
    turn = true; 
    enableBoxes(); 
    msgContainer.classList.add("hide"); 
}

// Function to enable all boxes
const enableBoxes = () => {
    boxes.forEach(box => {
        box.disabled = false;  
        box.innerText = "";  
    });
}


const disableAllBoxes = () => {
    boxes.forEach(box => box.disabled = true);
}


const showWinner = (winner) => {
    document.getElementById("winner").innerText = `Congratulations! ${winner} wins!`;
    msgContainer.classList.remove("hide"); // Show the winner message
    disableAllBoxes(); 
}


const checkWinner = () => {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        const val1 = boxes[a].innerText;
        const val2 = boxes[b].innerText;
        const val3 = boxes[c].innerText;

        if (val1 !== "" && val1 === val2 && val2 === val3) {
            showWinner(val1); 
            return; 
        }
    }
}

// Event listener for each box click
boxes.forEach(box => {
    box.addEventListener("click", () => {
        if (box.innerText !== "") return; // Prevent overwriting

        
        box.innerText = turn ? "O" : "X";
        box.disabled = true; 
        turn = !turn; 
        checkWinner();
    });
});


resetBtn.addEventListener("click", resetGame);


newGameBtn.addEventListener("click", resetGame);
