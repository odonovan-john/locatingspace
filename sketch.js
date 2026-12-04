locationsx = []
locationsy = []
numOfClouds = 20;


function setup() {
  createCanvas(400, 400);
  ellipseMode(CENTER);
  noLoop();
  height = 400
	for(let i = 0;i<numOfClouds; i++){
    locationsx.push(random(-100,500));
    locationsy.push(random(-200,200));
  }
}

function draw() {
	let blk = color(0,0,0)
	let liteblu = color(173,216,230)
	let drkblu = color(25,25,112)
	let drkgrn = color(10,90,10)
	let drkgrn2 = color(20,44,20)
	let brwn = color(82,57,47)
	let orng = color(242,175,19)
   let c1 = color(135, 206, 250); 
   let c2 = color(25, 25, 225); 
	let b1= brwn;
	let b2 = color(235,210,168);

  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(c1, c2, inter);
    stroke(c);
    line(0, y, width, y);
  }
//clouds
	
  fill("white");
	noStroke();
  for(let i = 0;i<numOfClouds; i++){
	  	ellipse(locationsx[i],locationsy[i],100,25);
		ellipse(locationsx[i]-10,locationsy[i]-10,40,20);
		circle(locationsx[i]+10,locationsy[i]-10,30);
	}

	push()
	fill(drkblu)
	rect(0,180,400,300)
	fill(drkgrn2)
	ellipse(280,180,180,25);
	fill(drkgrn)
	//right side
	ellipse(450,180,250,40);
	//left side
	ellipse(25,180,400,60);
	pop()

	push()
	fill(drkblu)
	stroke(liteblu)
	ellipse(100,315,150,50);
	ellipse(100,315,100,25);
	pop()
	
	//goose
	fill('250,230,200');
	ellipse(100,310,75,35);
	
	push()
	angleMode(DEGREES);
	translate(140,290)
	rotate(315);
	fill(blk)
	ellipse(0,0,75,15);
	pop()
	
	push()
	angleMode(DEGREES);
	translate(100,300);
	rotate(15);
	let body = lerpColor(b1, b2, .5);
	fill(body)
	ellipse(0,0,90,30);
	pop()
	
	push()
	angleMode(DEGREES);
	translate(160,270);
	rotate(280);
	fill('250,230,200');
	ellipse(0,0,20,35);
	pop()
	
	push()
	angleMode(DEGREES);
	translate(163,268);
	rotate(15);
	fill(blk)
	ellipse(0,0,12,8);
	pop()

	push()
	fill(liteblu)
	ellipse(280,220,50,10);
	ellipse(280,260,100,10);
	ellipse(280,300,150,10);
	ellipse(280,350,200,10);
	pop()

	push()
	fill(orng)
	circle(280,100,40);
	triangle(174,265,174,278,190,274);
	pop()

	push()
	fill("white");
	circle(167,265,5)
	pop()
	}
	