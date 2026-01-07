const canvas = document.getElementById("birdCanvas");
const ctx = canvas.getContext("2d");

// Game variables
let birdX = 50;
let birdY = 150;
let birdWidth = 30;
let birdHeight = 30;
let gravity = 0.5;
let velocity = 0; 
let jump = -8; 

let pipes = [];
let pipeWidth = 50;
let pipeGap = 120;
let frame = 0;
let gameOver = false;

// Draw bird
function drawBird() {
  ctx.fillStyle = "yellow";
  ctx.fillRect(birdX, birdY, birdWidth, birdHeight);
}

// Draw pipes
function drawPipes() {
  ctx.fillStyle = "green";
  for (let pipe of pipes) {
    ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top);
    ctx.fillRect(pipe.x, pipe.top + pipeGap, pipeWidth, canvas.height - pipe.top - pipeGap);
  }
}

// Update game
function update() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Bird movement
  velocity += gravity;
  birdY += velocity;
  drawBird();

  // Add pipes
  if (frame % 100 === 0) {
    let topHeight = Math.random() * (canvas.height - pipeGap - 50) + 20;
    pipes.push({ x: canvas.width, top: topHeight });
  }

  // Move pipes
  for (let pipe of pipes) {
    pipe.x -= 2;
    // Collision check
    if (
      birdX < pipe.x + pipeWidth &&
      birdX + birdWidth > pipe.x &&
      (birdY < pipe.top || birdY + birdHeight > pipe.top + pipeGap)
    ) {
      endGame();
    }
  }

  drawPipes();

  // Ground/ceiling check
  if (birdY + birdHeight >= canvas.height || birdY <= 0) {
    endGame();
  }

  frame++;
  requestAnimationFrame(update);
}

// End game
function endGame() {
  gameOver = true;
  alert("Game Over!");
  document.location.reload();
}

// Controls
document.addEventListener("keydown", function (e) {
  if (e.code === "Space" || e.code === "ArrowUp") {
    velocity = jump; 
  }
});

update();
