export class Background {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.snowflakes = [];
        for (let i = 0; i < 100; i++) {
            this.snowflakes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 3 + 1,
                speed: Math.random() * 1 + 0.5,
                wind: Math.random() * 0.5 - 0.25
            });
        }
    }

    update() {
        this.snowflakes.forEach(f => {
            f.y += f.speed;
            f.x += f.wind;
            if (f.y > this.height) {
                f.y = -5;
                f.x = Math.random() * this.width;
            }
        });
    }

    draw(ctx) {
        // Deep blue gradient background
        const grad = ctx.createLinearGradient(0, 0, 0, this.height);
        grad.addColorStop(0, '#0a192f');
        grad.addColorStop(1, '#1e3c72');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, this.width, this.height);

        // Draw snowflakes
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.snowflakes.forEach(f => {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
            ctx.fill();
        });
    }
}
