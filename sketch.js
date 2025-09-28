function setup() {
  createCanvas(700, 480);
  background(255, 182, 193); // light pink
  strokeWeight(20); // big brush
}

function draw() {
  // get mouse position
  let posX = mouseX;
  let posY = mouseY;

  // change color dynamically using HSB
  colorMode(HSB, 360, 100, 100);
  stroke(frameCount % 360, 80, 100); // hue changes over time

  // add some “water splash” randomness
  let offsetX = random(-15, 15);
  let offsetY = random(-15, 15);
  point(posX + offsetX, posY + offsetY);

  // optional jump function
  jump();
}

function jump() {
  console.log('Jumpy!!!!');
}

