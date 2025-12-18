export class Level {
    constructor(data, tileSize = 40) {
        this.data = data;
        this.tileSize = tileSize;
        this.width = data[0].length * tileSize;
        this.height = data.length * tileSize;
    }

    draw(ctx) {
        for (let y = 0; y < this.data.length; y++) {
            for (let x = 0; x < this.data[y].length; x++) {
                const tile = this.data[y][x];
                const xPos = x * this.tileSize;
                const yPos = y * this.tileSize;

                if (tile === 1) { // Wall/Platform
                    ctx.fillStyle = '#2c3e50';
                    ctx.fillRect(xPos, yPos, this.tileSize, this.tileSize);
                    ctx.fillStyle = 'white';
                    ctx.fillRect(xPos, yPos, this.tileSize, 4);
                } else if (tile === 2) { // Exit (Door)
                    ctx.fillStyle = '#f1c40f'; // Gold
                    ctx.fillRect(xPos + 10, yPos, this.tileSize - 20, this.tileSize);
                    // Garland/Wreath
                    ctx.strokeStyle = '#27ae60';
                    ctx.lineWidth = 4;
                    ctx.strokeRect(xPos + 15, yPos + 5, this.tileSize - 30, 10);
                } else if (tile === 3) { // Spikes
                    ctx.fillStyle = '#bdc3c7'; // Silver/Metal
                    ctx.beginPath();
                    ctx.moveTo(xPos, yPos + this.tileSize);
                    ctx.lineTo(xPos + this.tileSize / 2, yPos);
                    ctx.lineTo(xPos + this.tileSize, yPos + this.tileSize);
                    ctx.fill();
                }
            }
        }
    }

    checkCollision(rect) {
        const left = Math.floor(rect.x / this.tileSize);
        const right = Math.floor((rect.x + rect.width) / this.tileSize);
        const top = Math.floor(rect.y / this.tileSize);
        const bottom = Math.floor((rect.y + rect.height) / this.tileSize);

        for (let y = top; y <= bottom; y++) {
            for (let x = left; x <= right; x++) {
                if (this.data[y] && this.data[y][x] !== 0) {
                    return {
                        x: x * this.tileSize,
                        y: y * this.tileSize,
                        width: this.tileSize,
                        height: this.tileSize,
                        type: this.data[y][x]
                    };
                }
            }
        }
        return null;
    }
}
