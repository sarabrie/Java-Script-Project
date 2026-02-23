const table = document.getElementById("table");
const rows = 4;
const cells = 4;
let marks = document.getElementById("marks");
marks.textContent = 0;
let countEmptyPlaces = 16;
let moveFlag = false;
let checkReduction = false;
let checkWin = false;
let gameOverFlag = false;
let loadPage = true;
const instructionsButton = document.getElementById('instructions');
const instructionsText = document.getElementById('instructionsText');
const logOutButton = document.getElementById("logOut");
const audio = new Audio('../sounds/audio.mp3');

instructionsButton.onclick = function () {
    if (instructionsText.style.display === 'none' || instructionsText.style.display === "") {
        instructionsText.style.display = 'block';
    }
    else {
        instructionsText.style.display = 'none';
    }
};

function createTable() {
    for (let i = 0; i < rows; i++) {
        const tr = document.createElement("tr");
        for (let j = 0; j < cells; j++) {
            const td = document.createElement("td");
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
}

function setRandomLocatin() {
    const newValue = (Math.ceil(Math.random() * 2)) * 2;
    const randomNum = (Math.ceil(Math.random() * countEmptyPlaces));
    let counter = 0;
    countEmptyPlaces--;
    for (let i = 0; i < rows; i++)
        for (let j = 0; j < cells; j++)
            if (table.rows[i].cells[j].textContent === "") {
                counter++;
                if (counter === randomNum) {
                    table.rows[i].cells[j].textContent = newValue;
                    setCellBackground(table.rows[i].cells[j]);
                    return;
                }
            }
}

function movementRight() {
    moveFlag = false;
    for (let i = 0; i < rows; i++)
        for (let j = cells - 2; j >= 0; j--) {
            let fillLocation = table.rows[i].cells[j];
            if (fillLocation.textContent !== "")
                for (let k = cells - 1; k > j; k--) {
                    let emptyLocation = table.rows[i].cells[k];
                    if (emptyLocation.textContent === "") {
                        emptyLocation.textContent = fillLocation.textContent;
                        fillLocation.textContent = "";
                        moveFlag = true;
                        break;
                    }
                }
        }
}

function movementLeft() {
    moveFlag = false;
    for (let i = 0; i < rows; i++)
        for (let j = 1; j < cells; j++) {
            let fillLocation = table.rows[i].cells[j];
            if (fillLocation.textContent !== "")
                for (let k = 0; k < j; k++) {
                    let emptyLocation = table.rows[i].cells[k];
                    if (emptyLocation.textContent === "") {
                        emptyLocation.textContent = fillLocation.textContent;
                        fillLocation.textContent = "";
                        moveFlag = true;
                        break;
                    }
                }
        }
}

function movementUp() {
    moveFlag = false;
    for (let i = 0; i < cells; i++)
        for (let j = 1; j < rows; j++) {
            let fillLocation = table.rows[j].cells[i];
            if (fillLocation.textContent !== "")
                for (let k = 0; k < j; k++) {
                    let emptyLocation = table.rows[k].cells[i];
                    if (emptyLocation.textContent === "") {
                        emptyLocation.textContent = fillLocation.textContent;
                        fillLocation.textContent = "";
                        moveFlag = true;
                        break;
                    }
                }
        }
}

function movementDown() {
    moveFlag = false;
    for (let i = 0; i < cells; i++)
        for (let j = rows - 2; j >= 0; j--) {
            let fillLocation = table.rows[j].cells[i];
            if (fillLocation.textContent !== "")
                for (let k = rows - 1; k > j; k--) {
                    let emptyLocation = table.rows[k].cells[i];
                    if (emptyLocation.textContent === "") {
                        emptyLocation.textContent = fillLocation.textContent;
                        fillLocation.textContent = "";
                        moveFlag = true;
                        break;
                    }
                }
        }
}

function reductionRight() {
    checkReduction = false;
    for (let row = 0; row < rows; row++)
        for (let i = cells - 2; i >= 0; i--)
            if (table.rows[row].cells[i].textContent === table.rows[row].cells[i + 1].textContent && table.rows[row].cells[i + 1].textContent !== "") {
                table.rows[row].cells[i + 1].textContent *= 2;
                table.rows[row].cells[i].textContent = "";
                marks.textContent = parseInt(marks.textContent) + table.rows[row].cells[i + 1].textContent / 2;
                checkReduction = true;
                countEmptyPlaces++;
            }
}

function reductionLeft() {
    checkReduction = false;
    for (let row = 0; row < rows; row++)
        for (let i = 0; i < cells - 1; i++)
            if (table.rows[row].cells[i].textContent === table.rows[row].cells[i + 1].textContent && table.rows[row].cells[i + 1].textContent !== "") {
                table.rows[row].cells[i].textContent *= 2;
                table.rows[row].cells[i + 1].textContent = "";
                marks.textContent = parseInt(marks.textContent) + table.rows[row].cells[i].textContent / 2;
                checkReduction = true;
                countEmptyPlaces++;
            }
}

function reductionUp() {
    checkReduction = false;
    for (let column = 0; column < cells; column++)
        for (let i = 0; i < rows - 1; i++)
            if (table.rows[i].cells[column].textContent === table.rows[i + 1].cells[column].textContent && table.rows[i].cells[column].textContent !== "") {
                table.rows[i].cells[column].textContent *= 2;
                table.rows[i + 1].cells[column].textContent = "";
                marks.textContent = parseInt(marks.textContent) + table.rows[i].cells[column].textContent / 2;
                checkReduction = true;
                countEmptyPlaces++;
            }
}

function reductionDown() {
    checkReduction = false;
    for (let column = 0; column < cells; column++)
        for (let i = rows - 2; i >= 0; i--)
            if (table.rows[i].cells[column].textContent === table.rows[i + 1].cells[column].textContent && table.rows[i].cells[column].textContent !== "") {
                table.rows[i + 1].cells[column].textContent *= 2;
                table.rows[i].cells[column].textContent = "";
                marks.textContent = parseInt(marks.textContent) + table.rows[i + 1].cells[column].textContent / 2;
                checkReduction = true;
                countEmptyPlaces++;
            }
}

function win() {
    checkWin = true;
    const win = document.createElement("h2");
    win.innerHTML = "Congratulations!!!";
    document.body.appendChild(win);
    gameOverFlag = true;
    const toContinue = document.createElement("button");
    toContinue.innerHTML = "Continue";
    toContinue.onclick = () => {
        gameOverFlag = false;
        toContinue.remove();
        win.remove();
    };
    document.body.appendChild(toContinue);
}

function setCellBackground(cell) {
    const value = parseInt(cell.textContent);
    switch (value) {
        case 2:
            cell.style.backgroundColor = "#e8eaf6";
            break;
        case 4:
            cell.style.backgroundColor = "#f1e1f6";
            break;
        case 8:
            cell.style.backgroundColor = "#b2dfdb";
            break;
        case 16:
            cell.style.backgroundColor = "#ffccbc";
            break;
        case 32:
            cell.style.backgroundColor = "#d7ccc8";
            break;
        case 64:
            cell.style.backgroundColor = "#c5cae9";
            break;
        case 128:
            cell.style.backgroundColor = "#b39ddb";
            break;
        case 256:
            cell.style.backgroundColor = "#c8e6c9";
            break;
        case 512:
            cell.style.backgroundColor = "#aed581";
            break;
        case 1024:
            cell.style.backgroundColor = "#81c784";
            break;
        case 2048:
            if (!checkWin)
                win();
            cell.style.backgroundColor = "#66bb6a";
            break;
        case 4096:
            cell.style.backgroundColor = "#4db6ac";
            break;
        case 8192:
            cell.style.backgroundColor = "#7986cb";
            break;
        default:
            cell.style.backgroundColor = "#ffffff";
            break;
    }
}

function checkOption() {
    for (let i = 0; i < rows; i++)
        for (let j = 0; j < cells - 1; j++)
            if (table.rows[i].cells[j].textContent === table.rows[i].cells[j + 1].textContent)
                return true;
    for (let i = 0; i < cells; i++)
        for (let j = 0; j < rows - 1; j++)
            if (table.rows[j].cells[i].textContent === table.rows[j + 1].cells[i].textContent)
                return true;
}

function gameOver() {
    const gameOver = document.createElement("h2");
    gameOver.innerHTML = "Game Over";
    document.body.appendChild(gameOver);
    gameOverFlag = true;
    audio.pause();
    const tryAgainButton = document.createElement("button");
    tryAgainButton.innerHTML = "Try Again";
    tryAgainButton.onclick = () => {
        location.reload();
    };
    document.body.appendChild(tryAgainButton);
}

logOutButton.onclick = (event) => {
    event.preventDefault();
    window.location.href = './login.html';
}

createTable();
setRandomLocatin();
setRandomLocatin();

document.addEventListener("keydown", (event) => {

    if (loadPage) {
        audio.loop = true;
        audio.play();
        loadPage = false;
    }

    if (gameOverFlag) return;

    if (event.key === "ArrowRight") {
        movementRight();
        reductionRight();
        if (checkReduction)
            movementRight();
    }

    else if (event.key === "ArrowLeft") {
        movementLeft();
        reductionLeft();
        if (checkReduction)
            movementLeft();
    }

    else if (event.key === "ArrowUp") {
        movementUp();
        reductionUp();
        if (checkReduction)
            movementUp();
    }

    else if (event.key === "ArrowDown") {
        movementDown();
        reductionDown();
        if (checkReduction)
            movementDown();
    }

    if (moveFlag || checkReduction)
        setRandomLocatin();

    for (let i = 0; i < rows; i++)
        for (let j = 0; j < cells; j++) {
            let location = table.rows[i].cells[j];
            setCellBackground(location);
        }

    if (!countEmptyPlaces && !checkOption()) 
        gameOver();
});






