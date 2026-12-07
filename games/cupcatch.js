class Cupcatch
{
    start()
    {
        return new Promise((resolve) => {

        this.x = 0;
        this.y = 0;
        this.xmax = W - 17;
        this.ymax = H - 12;
        this.timer = null;
        this.resolve = resolve;
        this.click = this.click.bind(this);

        canvas.addEventListener("click", this.click);
        this.timer = setInterval(() => this.loop(), 750);
        });
    }
    
    loop()
    {
        this.x = Math.random() * this.xmax;
        this.y = Math.random() * this.ymax;
        draw.CoffeeMaker();
        this.draw();
    }

    stop()
    {
        clearInterval(this.timer);
        canvas.removeEventListener("click", this.click);
        draw.CoffeeMaker();
    }

    click(e)
    {
        const rect = canvas.getBoundingClientRect();
        const hx = (e.clientX - rect.left) * (canvas.width / rect.width);
        const hy = (e.clientY - rect.top) * (canvas.height / rect.height);

        if (this.bullseye(hx, hy))
        {
            this.stop();
            ctx.fillText("JAPKO", sW * 0.5, 225);

            if (this.resolve)
            {
                this.resolve();
                this.resolve = null;
            }
        }
    }

    draw()
    {
        draw.Screen();

        ctx.fillText("Error", W * 0.5, H * 0.3);
        ctx.fillText("Brak Kubka", W * 0.5, H * 0.4);


        ctx.fillStyle = "#000135";
        ctx.fillRect(this.x, this.y, 10, 12);
        ctx.fillRect(this.x + 10, this.y + 10 , 5, -3);
        ctx.fillRect(this.x + 15, this.y + 10 , 2, -7);
        ctx.fillRect(this.x + 10, this.y + 6 , 5, -3);

        ctx.lineWidth = 1;
        ctx.strokeRect(this.x, this.y, 10, 12);
        ctx.strokeRect(this.x + 10, this.y + 10 , 5, -3);
        ctx.strokeRect(this.x + 15, this.y + 10 , 2, -7);
        ctx.strokeRect(this.x + 10, this.y + 6 , 5, -3);
        ctx.lineWidth = 3;
    }

    bullseye(hx, hy)
    {
        return (
            hx >= this.x &&
            hx <= this.x + 17 &&
            hy >= this.y &&
            hy <= this.y + 12
        );
    }
}