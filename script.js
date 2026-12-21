const boxes = [
  [1, 4, 5, 8], // Box 1
  [2, 5, 6, 9], // Box 2
  [3, 6, 7, 10], // Box 3
  [8, 11, 12, 15], // Box 4
  [9, 12, 13, 16], // Box 5
  [10, 13, 14, 17], // Box 6
  [15, 18, 19, 22], // Box 7
  [16, 19, 20, 23], // Box 8
  [17, 20, 21, 24], // Box 9
];

let x = true;

let lines = document.querySelectorAll("button");

lines.forEach((line) => {
  line.addEventListener("click", () => {
    if (line.style.backgroundColor === "") {
      if (x) {
        line.style.backgroundColor = "#498BC9";
      } else {
        line.style.backgroundColor = "#F283AF";
      }

      const scored = boxFill();
      if (!scored) {
        x = !x;
      }

      checkWin();
    }
  });
});

let box = document.querySelectorAll("div.box");

const boxFill = () => {
  let scored = false;

  for (let i = 0; i < boxes.length; i++) {
    const boxs = boxes[i];
    const line1 = document.getElementById(`line${boxs[0]}`);
    const line2 = document.getElementById(`line${boxs[1]}`);
    const line3 = document.getElementById(`line${boxs[2]}`);
    const line4 = document.getElementById(`line${boxs[3]}`);

    if (
      box[i].style.backgroundColor === "" &&
      line1.style.backgroundColor !== "" &&
      line2.style.backgroundColor !== "" &&
      line3.style.backgroundColor !== "" &&
      line4.style.backgroundColor !== ""
    ) {
      if (x) {
        box[i].style.backgroundColor = "#498BC9";
        box[i].innerText = "X";
      } else {
        box[i].style.backgroundColor = "#F283AF";
        box[i].innerText = "Y";
      }

      scored = true;
    }
  }

  return scored;
};

const checkWin = () => {
  let cx = 0,
    cy = 0;

  box.forEach((b) => {
    if (b.innerText === "X") {
      cx++;
    } else if (b.innerText === "Y") {
      cy++;
    }
  });

  if (cx + cy === 9) {
    const winner = document.querySelector("#winner");

    if (cx > cy) {
      winner.innerText = "Player X wins! (Game will reset in 5 seconds)";
      winner.style.color = "#498BC9";
    } else {
      winner.innerText = "Player Y wins! (Game will reset in 5 seconds)";
      winner.style.color = "#F283AF";
    }

    setTimeout(() => {
      location.reload();
    }, 5000);
  }
};
