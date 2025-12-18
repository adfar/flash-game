export class StoryOverlay {
    constructor() {
        this.container = document.getElementById('story-overlay');
        this.textElement = document.getElementById('story-text');
        this.nextButton = document.getElementById('next-story');
        this.isVisible = false;
        this.onComplete = null;

        this.currentStory = [];
        this.currentIndex = 0;

        this.nextButton.addEventListener('click', () => this.next());
    }

    show(scripts, onComplete) {
        this.currentStory = scripts;
        this.currentIndex = 0;
        this.onComplete = onComplete;
        this.isVisible = true;

        this.container.classList.remove('hidden');
        this.display();
    }

    display() {
        if (this.currentIndex < this.currentStory.length) {
            this.textElement.innerText = this.currentStory[this.currentIndex];
        } else {
            this.hide();
        }
    }

    next() {
        this.currentIndex++;
        this.display();
    }

    hide() {
        this.isVisible = false;
        this.container.classList.add('hidden');
        if (this.onComplete) this.onComplete();
    }
}
