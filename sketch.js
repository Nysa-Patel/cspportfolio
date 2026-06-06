//Name: Nysa Patel
//Class: 1A CIS Intro to Java
//Program: Vector Lab
//Date: 05/29/25
//Extra: Gravity pulls the movers down + when mouse is clicked more movers are added

let movers=[];
let r = 0;
let g = 125;
let b = 255;
//Declare velocity

function setup() {
  createCanvas(windowWidth, windowHeight);
  
}

function draw() {
  background(0);
  if(movers.length<50) {
      movers.push(new Mover());
  }
  for (i = 0; i < movers.length; i++) {
      movers[i].update();
  movers[i].checkEdges();
  movers[i].show();
  }
}
class Mover {
  constructor() {
    this.position=createVector(random(width), random(height));
    this.velocity=createVector(2, 3);
    this.acceleration=createVector(0.1, 0.1);
  }
  update() {
      this.velocity.add(this.acceleration);
  //Add velocity to the position vector
  this.position.add(this.velocity);
    //gravity makes the vector point down
    let gravity = createVector(0,0.2);
    //put gravity on acceleration
    this.velocity.add(gravity);
    
    //resets acceleration
    this.acceleration.mult(0);
  }
  show(){
      ellipse(this.position.x, this.position.y, 10, 10);
    fill(random(0,255), random(0,255), random(0,255));
  }
  checkEdges(){
    if(this.position.y>1070){
    this.velocity.y*=-1;
  }
  if(this.position.x>1070){
    this.velocity.x*=-1;
  }
  if(this.position.y<=10){
    this.velocity.y*=-1;
  }
  if(this.position.x<=10){
    this.velocity.x*=-1;
  }
  this.velocity.limit(100);
  
  }

}
  function mouseClicked() {
      movers.push(new Mover());
  }