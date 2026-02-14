import { generateIdentityAssets } from '../api/replicateBridge.js';
import { ChatConsole, initChatLogic } from './ChatConsole.js';

export const IdentityForm = () => {
    return `
    <div class="creator-container glass-panel">
        <header class="creator-header">
            <h1 class="accent-text">FORJA DE IDENTIDAD</h1>
            <p>Define el ADN y la consciencia de tu Agente</p>
        </header>

        <form id="identity-form" class="identity-form">
            <div class="form-section">
                <h3><i class="fas fa-id-card"></i> Datos Básicos</h3>
                <div class="input-grid">
                    <div class="input-group">
                        <label>Nombre del Agente</label>
                        <input type="text" id="agent-name" placeholder="Ej: Silas" required>
                    </div>
                    <div class="input-group">
                        <label>Rol / Especialidad</label>
                        <input type="text" id="agent-role" placeholder="Ej: Estratega de Ventas" required>
                    </div>
                </div>
                <div class="input-group">
                    <label>Bio y Personalidad</label>
                    <textarea id="agent-bio" rows="3" placeholder="Describe su forma de hablar, sus valores y actitud..." required></textarea>
                </div>
            </div>

            <div class="form-section">
                <h3><i class="fas fa-dna"></i> ADN Visual</h3>
                <div class="input-grid">
                    <div class="input-group">
                        <label>Género</label>
                        <select id="agent-gender">
                            <option value="male">Masculino</option>
                            <option value="female">Femenino</option>
                            <option value="neutral">Andrógino / Neutral</option>
                        </select>
                    </div>
                    <div class="input-group">
                        <label>Tipo de Rostro</label>
                        <select id="agent-face">
                            <option value="joven">Joven / Energético</option>
                            <option value="maduro">Maduro / Autoritario</option>
                            <option value="sofisticado">Elegante / Sofisticado</option>
                        </select>
                    </div>
                </div>
                <div class="upload-zone" id="face-drop-zone">
                    <i class="fas fa-camera"></i>
                    <span>Subir Referencia Facial (Opcional)</span>
                    <input type="file" id="face-upload" hidden accept="image/*">
                    <div id="face-preview" class="preview-box"></div>
                </div>
            </div>

            <button type="submit" class="btn-primary" id="genesis-btn">
                <i class="fas fa-microchip"></i> INICIAR GÉNESIS
            </button>
        </form>
    </div>
    `;
};

export const initIdentityLogic = () => {
    const form = document.getElementById('identity-form');
    const dropZone = document.getElementById('face-drop-zone');
    const fileInput = document.getElementById('face-upload');
    const preview = document.getElementById('face-preview');

    if (!form) return;

    dropZone.onclick = () => fileInput.click();

    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                preview.style.backgroundImage = `url(${ev.target.result})`;
                preview.style.display = 'block';
                dropZone.querySelector('span').innerText = file.name;
            };
            reader.readAsDataURL(file);
        }
    };

    form.onsubmit = async (e) => {
        e.preventDefault();
        const btn = document.getElementById('genesis-btn');
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> GENERANDO IDENTIDAD...';

        const dna = {
            name: document.getElementById('agent-name').value,
            role: document.getElementById('agent-role').value,
            bio: document.getElementById('agent-bio').value,
            gender: document.getElementById('agent-gender').value,
            face_type: document.getElementById('agent-face').value
        };

        try {
            const assets = await generateIdentityAssets(dna);
            const avatar = { ...dna, ...assets };

            const app = document.getElementById('app');
            app.innerHTML = ChatConsole(avatar);
            initChatLogic(avatar);
        } catch (err) {
            console.error(err);
            alert("Error al generar la identidad.");
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-microchip"></i> INICIAR GÉNESIS';
        }
    };
};
