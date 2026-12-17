const canvas = document.getElementById("canva");
const ctx = canvas.getContext("2d");
const W = canvas.width, H = canvas.height;
const font = "'Pixelify Sans', sans-serif";

draw = new Draw();
cupcatch = new Cupcatch();
colormemory = new ColorMemory();

// ekran - 320 x 240
const sX = W * 0.34;
const sY = H * 0.225;
const sW = 320;
const sH = 240;

const startbtn = document.getElementById("startbtn");

drawCup = false;

ctx.save();

async function StartGame()
{
    startbtn.style.visibility = "hidden";

    await cupcatch.start();
    drawCup = true;
    draw.CoffeeMaker();

    await colormemory.start();

    draw.CoffeeMaker();
    draw.Screen();
    
    ctx.fillText("Mega", W * 0.5, H * 0.3);
    ctx.fillText("Big Win", W * 0.5, H * 0.4);
}

draw.CoffeeMaker();
StartScreen();
