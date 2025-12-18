import { Level } from '../entities/Level.js';
import { levels } from './levels.js';

export class LevelManager {
    constructor(engine) {
        this.engine = engine;
        this.currentLevelIndex = 0;
    }

    loadLevel(index) {
        this.currentLevelIndex = index;
        const levelData = levels[index];
        if (!levelData) {
            this.engine.showStory(["I found him! Snowy was waiting at the North Pole!", "Merry Christmas everyone!"]);
            return false;
        }

        const newLevel = new Level(levelData);
        this.engine.setLevel(newLevel);

        // Reset player position
        const player = this.engine.entities.find(e => e.constructor.name === 'Player');
        if (player) {
            player.x = 40;
            player.y = 400;
            player.velocityX = 0;
            player.velocityY = 0;
        }

        // Show Story Beats
        const stories = [
            null, // Intro handled in main.js
            ["The Frozen Forest is dark and full of spikes.", "I can hear a faint barking in the distance!", "Stay on the white snow, it's safer."],
            ["Mistletoe Mountains... the air is getting thinner.", "I see some paw prints leading higher up!"],
            ["The Ice Caves are slippery and cold.", "Snowy! Are you in here?"],
            ["Almost there! Reindeer Ridge is just ahead.", "I can see the North Pole lights!"],
            ["The North Pole! I must find him before the blizzard gets worse."]
        ];

        if (stories[index]) {
            this.engine.showStory(stories[index]);
        }

        return true;
    }

    nextLevel() {
        return this.loadLevel(this.currentLevelIndex + 1);
    }
}
