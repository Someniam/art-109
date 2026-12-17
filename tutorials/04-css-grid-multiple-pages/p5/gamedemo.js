var dollarX = 300;
var dollarY = 300;
var score = 0;
var dollarSize = 64;

function setup() {
  var canvas = createCanvas(600, 600);
  canvas.parent("game-container");
  textAlign(CENTER, CENTER);
}

function draw() {
  background(227, 158, 39);

  fill(255);
  textSize(24);
  text("Click the dollar sign!", width / 2, 35);
  text("Score: " + score, width / 2, 75);

  fill(100, 7, 50);
  textSize(dollarSize);
  text("$", dollarX, dollarY);
}

function mousePressed() {
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) {
    return;
  }

  if (dist(mouseX, mouseY, dollarX, dollarY) < dollarSize / 2) {
    score += 1;
    moveDollar();
  }
}

function moveDollar() {
  var nextX;
  var nextY;

  do {
    nextX = random(50, width - 50);
    nextY = random(120, height - 50);
  } while (dist(nextX, nextY, dollarX, dollarY) < 100);

  dollarX = nextX;
  dollarY = nextY;
}
