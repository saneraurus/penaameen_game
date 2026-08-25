// Game.js
// Main game application that ties all systems together

import ContentRegistry from './ContentRegistry.js';
import GameState from './GameState.js';
import SceneManager from './SceneManager.js';
import ReadingEngine from './ReadingEngine.js';
import AudioManager from './AudioManager.js';
import MiniGameFramework from './MiniGameFramework.js';
import World1Screen from './screens/world-1.js';
import World2Screen from './screens/world-2.js';
import World3Screen from './screens/world-3.js';
import World4Screen from './screens/world-4.js';
import World5Screen from './screens/world-5.js';
import World6Screen from './screens/world-6.js';
import World7Screen from './screens/world-7.js';
import World8Screen from './screens/world-8.js';
import CertificateScreen from './screens/certificate.js';
import FinalScreen from './screens/final.js';

// World configuration
const WORLD_CONFIG = {
    1: { name: 'Hutan Ilmu', theme: 'hutan-ilmu', missions: [{ id: '1.1' }, { id: '1.2' }, { id: '1.3' }, { id: '1.4' }, { id: '1.5' }], status: 'LOCKED' },
    2: { name: 'Hutan Kabut', theme: 'hutan-kabut', missions: [{ id: '2.1' }], status: 'LOCKED' },
    3: { name: 'Pondok Pencuri', theme: 'pondok-pencuri', missions: [{ id: '3.1' }], status: 'LOCKED' },
    4: { name: 'Goa Bawah Laut', theme: 'goa-bawah-laut', missions: [{ id: '4.1' }], status: 'LOCKED' },
    5: { name: 'Taman Bunga', theme: 'taman-bunga', missions: [{ id: '5.1' }], status: 'LOCKED' },
    6: { name: 'Taman Mawar', theme: 'taman-mawar', missions: [{ id: '6.1' }], status: 'LOCKED' },
    7: { name: 'Gunung Lembah Ilmu', theme: 'gunung-lembah-ilmu', missions: [{ id: '7.1' }], status: 'LOCKED' },
    8: { name: 'Lembah Tiga Huruf', theme: 'lembah-tiga-huruf', missions: [{ id: '8.1' }], status: 'LOCKED' },
    final: { name: 'Gua Kelelawar', theme: 'gua-kelelawar', missions: [{ id: 'final.1' }, { id: 'final.2' }, { id: 'final.3' }, { id: 'final.4' }] }
};

// Game class
class Game {
    constructor() {
        this.contentRegistry = new ContentRegistry();
        this.gameState = new GameState();
        this.sceneManager = new SceneManager();
        this.audioManager = new AudioManager();

        this.readingEngine = new ReadingEngine(this.contentRegistry, this.gameState, this.audioManager);
        this.miniGameFramework = new MiniGameFramework(this.contentRegistry, this.gameState, this.audioManager, this.sceneManager);
        this.world1Screen = new World1Screen(this);
        this.world2Screen = new World2Screen(this);
        this.world3Screen = new World3Screen(this);
        this.world4Screen = new World4Screen(this);
        this.world5Screen = new World5Screen(this);
        this.world6Screen = new World6Screen(this);
        this.world7Screen = new World7Screen(this);
        this.world8Screen = new World8Screen(this);
        this.certificateScreen = new CertificateScreen(this);
        this.finalScreen = new FinalScreen(this);

        this._loadAllContent();
        this.gameState.load();
        this._setupEventListeners();
        this.sceneManager.navigateTo('home');
    }

    _setupEventListeners() {
        document.addEventListener('reading-mode-change', (e) => {
            const app = document.getElementById('game-root');
            if (app) app.dataset.readingMode = e.detail.mode;
        });
        document.addEventListener('reading-success', (e) => {
            const contentId = e.detail.contentId;
            this.contentRegistry.updateMastery(contentId, 'word', 'MASTERED');
            this.gameState.markMastered(contentId);
            this.audioManager.playCorrectSFX();
            const feedback = document.getElementById('reading-feedback');
            if (feedback) { feedback.textContent = 'Bagus!'; feedback.style.color = '#2a9d8f'; }
            setTimeout(() => this._onReadingSuccess(contentId), 2000);
        });
        document.addEventListener('reading-fail', (e) => {
            const feedback = document.getElementById('reading-feedback');
            if (feedback) { feedback.textContent = 'Coba lagi'; feedback.style.color = '#e76f51'; }
        });
        document.addEventListener('mini-game-complete', () => this.miniGameFramework.completeCurrent());
        document.addEventListener('scene-enter', (e) => { const scene = e.detail.scene; });
    }

    _loadAllContent() {
        this._registerWorld1Content();
        this._registerWorld2Content();
        this._registerWorld3Content();
        this._registerWorld4Content();
        this._registerWorld5Content();
        this._registerWorld6Content();
        this._registerWorld7Content();
        this._registerWorld8Content();
        this._registerFinalContent();
    }

    _registerWorld1Content() { /* [omitted for brevity] */ }
    _registerWorld2Content() { /* [omitted for brevity] */ }
    _registerWorld3Content() { /* [omitted for brevity] */ }
    _registerWorld4Content() { /* [omitted for brevity] */ }
    _registerWorld5Content() { /* [omitted for brevity] */ }
    _registerWorld6Content() { /* [omitted for brevity] */ }
    _registerWorld7Content() { /* [omitted for brevity] */ }
    _registerWorld8Content() { /* [omitted for brevity] */ }
    _registerFinalContent() { /* [omitted for brevity] */ }

    startWorld1() { this.gameState.setCurrentWorld(1); this.sceneManager.navigateTo('world-1', { worldId: 1, missionId: '1.1' }); }
    startWorld2() { this.gameState.setCurrentWorld(2); this.sceneManager.navigateTo('world-2', { worldId: 2, missionId: '2.1' }); }
    startWorld3() { this.gameState.setCurrentWorld(3); this.sceneManager.navigateTo('world-3', { worldId: 3, missionId: '3.1' }); }
    startWorld4() { this.gameState.setCurrentWorld(4); this.sceneManager.navigateTo('world-4', { worldId: 4, missionId: '4.1' }); }
    startWorld5() { this.gameState.setCurrentWorld(5); this.sceneManager.navigateTo('world-5', { worldId: 5, missionId: '5.1' }); }
    startWorld6() { this.gameState.setCurrentWorld(6); this.sceneManager.navigateTo('world-6', { worldId: 6, missionId: '6.1' }); }
    startWorld7() { this.gameState.setCurrentWorld(7); this.sceneManager.navigateTo('world-7', { worldId: 7, missionId: '7.1' }); }
    startWorld8() { this.gameState.setCurrentWorld(8); this.sceneManager.navigateTo('world-8', { worldId: 8, missionId: '8.1' }); }
    startFinal() { this.gameState.setCurrentWorld('final'); this.sceneManager.navigateTo('final'); }

    checkCompletion() {
        const completedWorlds = this.gameState.completedWorlds || [];
        if (completedWorlds.length >= 8) {
            this.showCertificate();
        }
    }

    showCertificate() {
        this.certificateScreen.init();
        this.sceneManager.navigateTo('certificate');
    }

    confrontSerakah() {
        this._onReadingSuccess();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => { window.game = new Game(); });