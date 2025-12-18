import '../style.css';
import { Engine } from './Engine.js';
import { Player } from './entities/Player.js';
import { LevelManager } from './utils/LevelManager.js';
import { StoryOverlay } from './utils/StoryOverlay.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

function resize() {
    const container = document.getElementById('game-container');
    const scaleX = window.innerWidth / GAME_WIDTH;
    const scaleY = window.innerHeight / GAME_HEIGHT;
    const scale = Math.min(scaleX, scaleY, 1);

    container.style.transform = `scale(${scale})`;
}

window.addEventListener('resize', resize);
resize();

const engine = new Engine(canvas, ctx);
const overlay = new StoryOverlay();
engine.setStoryOverlay(overlay);

const levelManager = new LevelManager(engine);
engine.setLevelManager(levelManager);

const player = new Player(40, 480, engine);
engine.addEntity(player);

levelManager.loadLevel(0);
engine.start();

// Intro Story
engine.showStory([
    "December 18th... the snow is falling heavily in the village.",
    "But my little puppy, Snowy, is missing!",
    "I have to find him before Christmas morning.",
    "The golden doors will lead me further into the wild.",
    "Use Arrows or WASD to move and jump. Watch out for icy spikes!"
]);
