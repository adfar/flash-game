export class Player {
    constructor(x, y, engine) {
        this.x = x;
        this.y = y;
        this.engine = engine;
        this.width = 40;
        this.height = 40;
        this.velocityX = 0;
        this.velocityY = 0;
        this.speed = 5;
        this.jumpForce = 12;
        this.isGrounded = false;
    }

    update(dt, input, level) {
        // Horizontal movement
        if (input.isDown('ArrowLeft') || input.isDown('KeyA')) {
            this.velocityX = -this.speed;
        } else if (input.isDown('ArrowRight') || input.isDown('KeyD')) {
            this.velocityX = this.speed;
        } else {
            this.velocityX *= 0.8; // Friction
        }

        // Apply horizontal velocity
        this.x += this.velocityX;

        // Horizontal Collision
        let hit = level.checkCollision(this);
        if (hit) {
            if (hit.type === 1) { // Wall
                if (this.velocityX > 0) {
                    this.x = hit.x - this.width;
                } else if (this.velocityX < 0) {
                    this.x = hit.x + hit.width;
                }
                this.velocityX = 0;
            } else if (hit.type === 3) { // Spike
                this.die();
            } else if (hit.type === 2) { // Exit
                this.onExit();
            }
        }

        // Jump
        if ((input.isDown('ArrowUp') || input.isDown('KeyW') || input.isDown('Space')) && this.isGrounded) {
            this.velocityY = -this.jumpForce;
            this.isGrounded = false;
            if (this.engine.audio) this.engine.audio.playJump();
        }

        // Gravity
        this.velocityY += 0.6; // Gravity constant

        // Apply vertical velocity
        this.y += this.velocityY;
        this.isGrounded = false;

        // Vertical Collision
        hit = level.checkCollision(this);
        if (hit) {
            if (hit.type === 1) { // Wall
                if (this.velocityY > 0) {
                    this.y = hit.y - this.height;
                    this.isGrounded = true;
                    this.velocityY = 0;
                } else if (this.velocityY < 0) {
                    this.y = hit.y + hit.height;
                    this.velocityY = 0;
                }
            } else if (hit.type === 3) { // Spike
                this.die();
            } else if (hit.type === 2) { // Exit
                this.onExit();
            }
        }

        // Screen boundaries
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > level.width) this.x = level.width - this.width;

        // Death if fall off screen
        if (this.y > 600) {
            this.die();
        }
    }

    die() {
        this.x = 40;
        this.y = 400;
        this.velocityY = 0;
        this.velocityX = 0;
        if (this.engine.audio) this.engine.audio.playHurt();
    }

    onExit() {
        if (this.engine.audio) this.engine.audio.playWin();
        // Will be connected to level manager
        if (this.engine) this.engine.nextLevel();
    }

    draw(ctx) {
        // Draw simple player (Santa theme?)
        ctx.fillStyle = '#ff4d4d'; // Christmas Red
        ctx.fillRect(this.x, this.y, this.width, this.height);

        // Add a "pom-pom" on top
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2, this.y, 8, 0, Math.PI * 2);
        ctx.fill();

        // Eyes
        ctx.fillStyle = 'black';
        ctx.fillRect(this.x + 10, this.y + 10, 4, 4);
        ctx.fillRect(this.x + 26, this.y + 10, 4, 4);
    }
}
