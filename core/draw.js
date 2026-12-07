class Draw {
    Screen()
    {
        ctx.fillStyle = "lightgoldenrodyellow";
        ctx.font = "50px " + font;
        ctx.fillRect(sX, sY, sW, sH);
        ctx.fillStyle = "black";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
    }
    CoffeeMaker()
    {
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, W, H);

        // front podstawy
        ctx.fillStyle = "#3A3F4B";
        ctx.fillRect(W * 0.25, H - 75, W * 0.5, 50);
        ctx.strokeStyle = "black";
        ctx.lineWidth = 3;
        ctx.strokeRect(W * 0.25, H - 75, W * 0.5, 50);

        // gora podstawy
        ctx.beginPath();
        ctx.moveTo(W * 0.25, H - 75);
        ctx.lineTo((W * 0.25) + 5, H - 100);
        ctx.lineTo((W * 0.75) - 5, H - 100);
        ctx.lineTo(W * 0.75, H - 75);
        ctx.lineTo(W * 0.25, H - 75);
        ctx.closePath();

        ctx.fillStyle = "#626875";
        ctx.fill();
        ctx.strokeStyle = "black";
        ctx.lineWidth = 3;
        ctx.stroke();

        // dolny korpus
        ctx.fillStyle = "#161D2A";
        ctx.fillRect((W * 0.25) + 5, H - 100, W * 0.5 - 10, H * -0.30);
        ctx.strokeRect((W * 0.25) + 5, H - 100, W * 0.5 - 10, H * -0.30);

        // gorny korpus
        ctx.fillStyle = "#121722";
        ctx.beginPath();
        ctx.roundRect(W * 0.2, H * 0.7 - 100, W * 0.6, H * -0.5, 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // front
        ctx.fillStyle = "#0e121b";
        ctx.beginPath();
        ctx.roundRect(W * 0.3, H * 0.625, W * 0.4, H * -0.50, 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // wylot
        ctx.fillStyle = "#5e4013";
        ctx.fillRect(W * 0.425, H * 0.625, W * 0.15, 20);
        ctx.strokeRect(W * 0.425, H * 0.625, W * 0.15, 20);

        ctx.fillStyle = "#aaa8a4";
        ctx.fillRect(W * 0.5 - 10, H * 0.625 + 20, 20, 15);
        ctx.strokeRect(W * 0.5 - 10, H * 0.625 + 20, 20, 15);

        // ekran
        ctx.fillStyle = "black";
        ctx.fillRect(W * 0.34, H * 0.225, 320, 240);

        if (drawCup)
            this.CoffeeCup();
    }

    CoffeeCup()
    {
        ctx.fillStyle = "#000135";
        ctx.fillRect(W * 0.45, H - 85, 100, -125);
        ctx.fillRect(W * 0.55, H - 120, 25, 15);
        ctx.fillRect(W * 0.55 + 25, H - 105, 15, -75);
        ctx.fillRect(W * 0.55, H - 180, 25, 15);

        ctx.strokeRect(W * 0.45, H - 85, 100, -125);
        ctx.strokeRect(W * 0.55, H - 120, 25, 15);
        ctx.strokeRect(W * 0.55 + 25, H - 105, 15, -75);
        ctx.strokeRect(W * 0.55, H - 180, 25, 15);
    }
}