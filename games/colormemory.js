class ColorMemory {

    sleep(ms) {
        return new Promise((r) => setTimeout(r, ms));
    }

    start() {
        return new Promise((resolve) => {
            const pw = 100, ph = 75, space = 20;
            const sx = (W - (pw * 2 + space)) / 2;
            const sy = (H - (ph * 2 + space)) / 2 - 100;

            this.buttons = [
                { x: sx, y: sy, w: pw, h: ph, color: "#1b5e20", light: "#69f0ae" },
                { x: sx + pw + space, y: sy, w: pw, h: ph, color: "#b71c1c", light: "#ff5252" },
                { x: sx, y: sy + ph + space, w: pw, h: ph, color: "#0d47a1", light: "#448aff" },
                { x: sx + pw + space, y: sy + ph + space, w: pw, h: ph, color: "#f57f17", light: "#ffeb3b" },
            ];

            this.active = false;
            this.click = this.click.bind(this);
            this.resolve = resolve;
            this.sequence = [];
            this.input = 0;
            this.flash = null;
            this.canClick = false;
            this.active = true;

            canvas.addEventListener("click", this.click);
            this.startscreen();
        });
    }

    async startscreen() {
        draw.Screen();

        ctx.font = "50px " + font;
        ctx.fillText("Error", W * 0.5, H * 0.3);

        ctx.font = "40px " + font;
        ctx.fillText("Zrób Memory", W * 0.5, H * 0.4);

        ctx.font = "25px " + font;
        ctx.fillText("Przygotuj się", W * 0.5, H * 0.5);

        await this.sleep(2000);
        if (!this.active) return;
        this.nextRound();
    }

    async nextRound() {
        if (!this.active) return;
        this.sequence.push(Math.floor(Math.random() * this.buttons.length));
        this.input = 0;
        await this.showSequence();
    }

    async showSequence() {
        this.canClick = false;
        this.draw();
        await this.sleep(800);

        for (const idx of this.sequence) {
            if (!this.active) return;
            this.flash = idx;
            this.draw();
            await this.sleep(500);

            this.flash = null;
            this.draw();
            await this.sleep(500);
        }

        if (!this.active) return;
        this.canClick = true;
    }

    click(e) {
        if (!this.canClick) return;

        const rect = canvas.getBoundingClientRect();
        const hx = (e.clientX - rect.left) * (canvas.width / rect.width);
        const hy = (e.clientY - rect.top) * (canvas.height / rect.height);

        const idx = this.buttons.findIndex(
            (p) => hx >= p.x && hx <= p.x + p.w && hy >= p.y && hy <= p.y + p.h
        );
        if (idx === -1) return;

        this.flash = idx;
        this.draw();
        setTimeout(() => {
            this.flash = null;
            if (this.active) this.draw();
        }, 200);

        if (idx !== this.sequence[this.input]) {
            this.canClick = false;
            this.sequence = [];
            setTimeout(() => this.nextRound(), 1500);
            return;
        }

        this.input++;
        if (this.input < this.sequence.length) return;

        this.canClick = false;
        if (this.sequence.length >= 5) {
            this.stop();
            return;
        }
        setTimeout(() => this.nextRound(), 1000);
    }

    stop() {
        this.active = false;
        this.canClick = false;
        this.flash = null;
        canvas.removeEventListener("click", this.click);
        this.resolve(true);
    }

    draw() {
        draw.Screen();

        this.buttons.forEach((p, i) => {
            ctx.fillStyle = i === this.flash ? p.light : p.color;
            ctx.fillRect(p.x, p.y, p.w, p.h);
        });
    }
}