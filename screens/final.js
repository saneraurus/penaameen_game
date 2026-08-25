// Final Screen - Gua Kelelawar
// Si Serakah confrontation and royal pusaka recovery

export default class FinalScreen {
    constructor(game) {
        this.game = game;
        this.currentMission = 1;
        this.isConfrontationOver = false;
    }

    init() {
        this._renderFinal();
    }

    _renderFinal() {
        const app = document.getElementById('game-root');
        if (!app) return;

        app.innerHTML = `
            <div style="position: fixed; width: 100%; height: 100%; background: #1a1a2e; color: white; font-family: inherit; padding: 2rem; z-index: 100;">
                <h2 style="color: #ffd700;">Gua Kelelawar - Si Serakah</h2>
                <p>Anda telah tiba di gua kelelawar.</p>
                <p>Si Serakah menghadang jalannya.</p>
                <button class="btn-primary" onclick="window.game.confrontSerakah()">Tantang Si Serakah</button>
            </div>
        `;
    }
}