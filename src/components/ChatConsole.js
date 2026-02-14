export const ChatConsole = (avatar) => {
    return `
    <div class="console-container glass-panel">
        <aside class="console-sidebar">
            <div class="avatar-card neon-border">
                <img src="${avatar.face_url}" alt="Agent Face" class="agent-face">
                <div class="agent-info">
                    <h2 class="accent-text">${avatar.name}</h2>
                    <p class="role-badge">${avatar.role}</p>
                </div>
            </div>
            <nav class="console-nav">
                <div class="nav-item active"><i class="fas fa-terminal"></i> Consola</div>
                <div class="nav-item"><i class="fas fa-brain"></i> Conocimiento</div>
                <div class="nav-item"><i class="fas fa-bolt"></i> Habilidades</div>
            </nav>
        </aside>

        <main class="console-main">
            <header class="console-header">
                <div class="status-indicator">
                    <span class="status-dot pulse"></span>
                    <span>ONLINE / NEURAL LINK ACTIVE</span>
                </div>
            </header>

            <div id="chat-history" class="chat-history">
                <div class="message system">
                    <span class="prefix">[SYSTEM]</span>
                    <p>Neural interface established. ${avatar.name} is ready for instructions.</p>
                </div>
            </div>

            <footer class="console-footer">
                <div class="input-wrapper neon-border">
                    <button id="voice-btn" class="voice-btn"><i class="fas fa-microphone"></i></button>
                    <input type="text" id="user-input" placeholder="Ingresa comandos o consulta al agente..." autofocus>
                    <button id="send-btn" class="send-btn"><i class="fas fa-paper-plane"></i></button>
                </div>
            </footer>
        </main>
    </div>
    `;
};

export const initChatLogic = (avatar) => {
    const history = document.getElementById('chat-history');
    const input = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    const addMessage = (text, type = 'user') => {
        const msg = document.createElement('div');
        msg.className = `message ${type}`;
        msg.innerHTML = `
            <span class="prefix">${type === 'user' ? '[USER]' : '[' + avatar.name.toUpperCase() + ']'}</span>
            <p>${text}</p>
        `;
        history.appendChild(msg);
        history.scrollTop = history.scrollHeight;
    };

    const handleSend = () => {
        const text = input.value.trim();
        if (text) {
            addMessage(text, 'user');
            input.value = '';

            // Simular respuesta
            setTimeout(() => {
                addMessage("Entendido. Estoy procesando tu solicitud basándome en mi base de conocimientos.", 'agent');
            }, 1000);
        }
    };

    sendBtn.onclick = handleSend;
    input.onkeypress = (e) => {
        if (e.key === 'Enter') handleSend();
    };
};
