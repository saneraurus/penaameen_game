// Certificate Screen - Royal Certificate of Reading Adventure
// Displays child's completion badge with artwork, stars, and royal seal

export default class CertificateScreen {
    constructor(game) {
        this.game = game;
        this.childName = this.game.gameState.nickname || 'Sahabat';
        this.stars = this.game.gameState.stars || 0;
        this.worldsCompleted = this.game.gameState.completedWorlds || [];
    }

    init() {
        this._renderCertificate();
    }

    _renderCertificate() {
        const app = document.getElementById('game-root');
        if (!app) return;

        app.innerHTML = `
            <div class="certificate" style="max-width: 600px; margin: 2rem auto; padding: 2rem; 
                background: #f5f0e2; border: 4px solid #264653; border-radius: 10px; 
                font-family: 'Nunit Sans', serif; color: #264653;">
                <h1 style="color: #264653; text-align: center; margin-bottom: 1rem;">
                    SERTIFIKAT PENUTUR MEMBACA
                </h1>
                <div style="width: 120px; height: 120px; border: 4px solid #264653;
                    border-radius: 50%; margin: 1rem auto; background: #fff; 
                    display: flex; align-items: center; justify-content: center;
                    margin-bottom: 1rem; font-size: 3rem; color: #2a9d8f;">
                    BBM
                </div>
                <h2 style="color: #264653; text-align: center; margin: 0.5rem 0;">
                    Penutur Membaca Surga Raja
                </h2>
                <div style="color: #666; text-align: center; margin: 0.5rem 0;">
                    ${this.childName}
                </div>
                <div style="color: #d4a853; text-align: center; margin: 1rem 0;">
                    <span style="font-size: 1.5rem;">⭐ ⭐ ⭐</span>
                    <span>${this.stars} Bintang</span>
                </div>
                <p style="color: #264653; text-align: center; font-size: 1.1rem; margin: 1rem 0;">
                    telah menyelesaikan petualangan membaca
                </p>
                <p style="color: #264653; text-align: center; font-size: 1.1rem;">
                    Dunia 1-8 lengkap
                </p>
                <div style="width: 80px; height: 80px; border: 4px solid #264653;
                    border-radius: 50%; margin: 1rem auto; background: #fff;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 2rem; color: #2a9d8f;;">✓</div>
                <p style="color: #666; text-align: center; font-size: 0.9rem; margin-top: 1rem;">
                    ${new Date().toLocaleDateString('id-ID')}
                </p>
                <div style="margin-top: 2rem; text-align: center;">
                    <img src="https://via.placeholder.com/100/2a9d8f/fff?text=Albar" 
                         alt="Albar" style="width: 50px; height: 50px; margin: 0 10px;">
                    <img src="https://via.placeholder.com/100/50e3c2/fff?text=Wana" 
                         alt="Wana" style="width: 50px; height: 50px; margin: 0 10px;">
                    <img src="https://via.placeholder.com/100/f39c12/fff?text=Laba" 
                         alt="Laba" style="width: 50px; height: 50px;">
                </div>
                <p style="color: #264653; text-align: center; font-size: 0.9rem; margin-top: 1rem;">
                    Royal Seal
                </p>
            </div>
        `;
    }
}