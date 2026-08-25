// SceneManager.js
// Manages scene transitions and navigation between game screens
// Reuses existing architecture as specified

class SceneManager {
    constructor() {
        this.currentScene = 'home'; // home, world-map, world-1, final, ending, certificate
        this.sceneStack = []; // for navigation history
        this.transitionConfig = {
            duration: 500, // ms
            type: 'fade', // fade, slide, push
            direction: 'none'
        };
    }

    // Navigate to a new scene
    navigateTo(sceneName, params = {}) {
        // Push current scene onto stack before transition
        if (this.currentScene !== sceneName) {
            this.sceneStack.push({
                name: this.currentScene,
                params: { ...this.getCurrentParams() }
            });
        }

        this.currentScene = sceneName;
        this.triggerTransitionIn(params);
    }

    // Go back to previous scene
    goBack() {
        if (this.sceneStack.length > 0) {
            const prev = this.sceneStack.pop();
            this.triggerTransitionOut(prev.name, prev.params);
        } else {
            this.navigateTo('home');
        }
    }

    // Get current scene parameters
    getCurrentParams() {
        // Would return relevant state from current scene
        return {};
    }

    // Trigger transition into a scene
    triggerTransitionIn(params) {
        const app = document.getElementById('game-root');
        if (!app) return;

        app.style.transition = `opacity ${this.transitionConfig.duration}ms ${this.transitionConfig.type}`;
        app.style.opacity = '0';

        setTimeout(() => {
            // Notify the new scene to initialize
            const event = new CustomEvent('scene-enter', {
                detail: { scene: this.currentScene, params }
            });
            document.dispatchEvent(event);
            app.style.opacity = '1';
        }, this.transitionConfig.duration);
    }

    // Trigger transition out of a scene
    triggerTransitionOut(targetScene, params) {
        const app = document.getElementById('game-root');
        if (!app) return;

        app.style.transition = `opacity ${this.transitionConfig.duration}ms ${this.transitionConfig.type}`;
        app.style.opacity = '0';

        setTimeout(() => {
            this.navigateTo(targetScene, params);
        }, this.transitionConfig.duration);
    }

    // Push scene onto stack (for modal dialogues, etc.)
    pushScene(sceneName, params = {}) {
        this.sceneStack.push({
            name: this.currentScene,
            params: this.getCurrentParams()
        });
        this.navigateTo(sceneName, params);
    }

    // Pop scene from stack
    popScene() {
        if (this.sceneStack.length > 0) {
            const prev = this.sceneStack.pop();
            this.triggerTransitionOut(prev.name, prev.params);
        }
    }

    // Current scene handlers
    onSceneEnter(callback) {
        document.addEventListener('scene-enter', callback);
    }

    onSceneLeave(callback) {
        document.addEventListener('scene-leave', callback);
    }

    // Reset to home
    resetToHome() {
        this.sceneStack = [];
        this.navigateTo('home');
    }
}

export default SceneManager;