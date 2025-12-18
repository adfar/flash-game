import { Input } from './utils/Input.js';
import { Background } from './utils/Background.js';
import { AudioManager } from './utils/AudioManager.js';

export class Engine {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.input = new Input();
        this.background = new Background(canvas.width, canvas.height);
        this.audio = new AudioManager();
        this.lastTime = 0;
        this.paused = false;

        this.entities = [];
        this.gravity = 0.5;
    }

    start() {
        this.loop(0);
    }

    update(deltaTime) {
        if (this.paused || this.storyActive) return;

        const dt = deltaTime / 16.66; // Normalized to ~60fps
        this.background.update();

        this.entities.forEach(entity => {
            if (entity.update) entity.update(dt, this.input, this.level);
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw Background
        this.background.draw(this.ctx);

        // Draw Level
        if (this.level) this.level.draw(this.ctx);

        // Draw Entities
        this.entities.forEach(entity => {
            if (entity.draw) entity.draw(this.ctx);
        });
    }

    setLevel(level) {
        this.level = level;
    }

    setStoryOverlay(overlay) {
        this.storyOverlay = overlay;
    }

    setLevelManager(manager) {
        this.levelManager = manager;
    }

    nextLevel() {
        if (this.levelManager) {
            this.levelManager.nextLevel();
        }
    }

    showStory(scripts) {
        this.storyActive = true;
        this.storyOverlay.show(scripts, () => {
            this.storyActive = false;
        });
    }

    loop(timestamp) {
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        this.update(deltaTime);
        this.draw();

        requestAnimationFrame((t) => this.loop(t));
    }

    addEntity(entity) {
        this.entities.push(entity);
    }
}
