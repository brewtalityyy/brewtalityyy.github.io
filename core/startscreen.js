function StartScreen()
{
    draw.Screen();
    
    ctx.translate(sX, sY);

    ctx.fillText("Brewtality", sW * 0.5, 30);

    ctx.font = "25px " + font;
    ctx.fillText("Misja jest prosta:", sW * 0.5, 70);
    ctx.fillText("Zaparzyć kawę", sW * 0.5, 95);

    ctx.font = "15px " + font;
    ctx.fillText("Marcin Smyk 4C", sW * 0.5, 225);

    ctx.restore();
}