const output = document.getElementById("output");
const btn = document.getElementsByTagName("button");
const userWin = document.getElementById("USER");
const computerWin = document.getElementById("COMPUTER");
const dialog = document.getElementById("winDialog");
const close = document.getElementById("close");

let USER_CHOICE = "";
let COMPUTER_CHOICE = "";
let USER_WIN = 0;
let COMPUTER_WIN = 0;
let COUNT = 0;

function rock() {
  USER_CHOICE = btn[0].textContent;
}

function paper() {
  USER_CHOICE = btn[1].textContent;
}

function scissor() {
  USER_CHOICE = btn[2].textContent;
}

function game() {
  let choice = Math.random().toFixed(2);

  if (choice < 0.33) {
    COMPUTER_CHOICE = "ROCK";
  } else if (choice < 0.66) {
    COMPUTER_CHOICE = "PAPER";
  } else {
    COMPUTER_CHOICE = "SCISSOR";
  }

  if ((USER_CHOICE !== "") & (COMPUTER_CHOICE !== "")) {
    console.log("USER CHOICE: ", USER_CHOICE);
    console.log("COMPUTER CHOICE: ", COMPUTER_CHOICE);

    if (
      (USER_CHOICE === "ROCK" && COMPUTER_CHOICE === "SCISSOR") ||
      (USER_CHOICE === "PAPER" && COMPUTER_CHOICE === "ROCK") ||
      (USER_CHOICE === "SCISSOR" && COMPUTER_CHOICE === "PAPER")
    ) {
      // alert(
      //   `USER CHOICE: ${USER_CHOICE}\nCOMPUTER CHOICE: ${COMPUTER_CHOICE}\nUSER WINS! 🥳`
      // );
      output.classList.add("show");
      output.innerHTML = `USER_CHOICE: ${USER_CHOICE}\nCOMPUTER_CHOICE: ${COMPUTER_CHOICE}\n`;
      output.innerHTML += "🥳 USER WINS! 🥳";
      USER_WIN += 1;
      userWin.textContent = USER_WIN;
      COUNT += 1;
    } else if (USER_CHOICE === COMPUTER_CHOICE) {
      // alert(
      //   `USER CHOICE: ${USER_CHOICE}\nCOMPUTER CHOICE: ${COMPUTER_CHOICE}\nIT's a DRAW`
      // );
      output.classList.add("show");
      output.innerHTML = `USER_CHOICE: ${USER_CHOICE}\nCOMPUTER_CHOICE: ${COMPUTER_CHOICE}\n`;
      output.innerHTML += "🤔 IT's a DRAW 🤔";
    } else {
      // alert(
      //   `USER CHOICE: ${USER_CHOICE}\nCOMPUTER CHOICE: ${COMPUTER_CHOICE}\nCOMPUTER WINS! 😭`
      // );
      output.classList.add("show");
      output.innerHTML = `USER_CHOICE: ${USER_CHOICE}\nCOMPUTER_CHOICE: ${COMPUTER_CHOICE}\n`;
      output.innerHTML += "😭 COMPUTER WINS! 😭";

      COMPUTER_WIN += 1;
      computerWin.textContent = COMPUTER_WIN;
      COUNT += 1;
    }
  }
}
