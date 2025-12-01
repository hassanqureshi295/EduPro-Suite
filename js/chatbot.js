// ============ SELECT ELEMENTS ============
const chatMessages = document.getElementById("chat-messages");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("sendBtn");

// ============ EVENT LISTENERS ============
sendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

// ============ SEND MESSAGE FUNCTION ============
function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, "user");
    saveMessage(message, "user"); // Save to history
    chatInput.value = "";
    scrollBottom();

    sendToBackend(message);
}

// ============ ADD MESSAGE TO CHAT ============
function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.className = "chat-msg " + sender;

    if (sender === "bot") {
        msg.innerHTML = formatMessage(text);
    } else {
        msg.textContent = text;
    }

    chatMessages.appendChild(msg);
    scrollBottom();
}

// ============ SCROLL TO BOTTOM ============
function scrollBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ============ FORMAT MESSAGE FUNCTION ============
function formatMessage(text) {
    if (!text) return "";

    const escapeHTML = (str) => str.replace(/[&<>"']/g, 
        (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])
    );

    text = escapeHTML(text);
    text = text.replace(/\n/g, "<br>");
    text = text.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");
    text = text.replace(/\*(.*?)\*/g, "<i>$1</i>");
    text = text.replace(/^- (.*)/gm, "<li>$1</li>");

    if (/<li>/.test(text)) text = "<ul>" + text + "</ul>";

    return text;
}

// ============ SAVE TO LOCALSTORAGE ============
function saveMessage(text, sender) {
    let history = JSON.parse(localStorage.getItem("chatHistory")) || [];
    history.push({ text, sender, time: new Date().toISOString() });
    localStorage.setItem("chatHistory", JSON.stringify(history));
}

// ============ SEND TO BACKEND ============
async function sendToBackend(userMsg) {
    addMessage("Typing...", "bot");
    saveMessage("Typing...", "bot"); // placeholder

    try {
        const res = await fetch("http://127.0.0.1:5000/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: userMsg })
        });

        const data = await res.json();
        const reply = data.reply || "Error: No reply.";

        const lastBot = document.querySelector(".chat-msg.bot:last-child");
        lastBot.innerHTML = formatMessage(reply);

        saveMessage(reply, "bot"); // save actual AI reply

    } catch (error) {
        const lastBot = document.querySelector(".chat-msg.bot:last-child");
        if (lastBot) lastBot.textContent = "Server error";
        console.error(error);
    }
}

// ============ MODAL FUNCTIONALITY ============
document.addEventListener('DOMContentLoaded', () => {
    const chatHistoryBtn = document.getElementById('chatHistoryBtn');
    const settingsBtn = document.getElementById('settingsBtn');

    const chatHistoryModal = document.getElementById('chatHistoryModal');
    const settingsModal = document.getElementById('settingsModal');

    // Open Chat History modal and load messages
    chatHistoryBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loadChatHistory();
        chatHistoryModal.style.display = 'flex';
    });

    // Open Settings modal
    settingsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        settingsModal.style.display = 'flex';
    });

    // Close buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('close')) {
            const modalId = e.target.getAttribute('data-modal');
            document.getElementById(modalId).style.display = 'none';
        }
        // Close if clicking outside modal content
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
});

// ============ LOAD CHAT HISTORY ============
function loadChatHistory() {
    const chatHistoryModalContent = document.querySelector('#chatHistoryModal .modal-content');
    const history = JSON.parse(localStorage.getItem("chatHistory")) || [];
    let html = '<h2>Chat History</h2>';
    if (history.length === 0) html += '<p>No previous chats found.</p>';
    else {
        html += '<ul>';
        history.forEach(msg => {
            html += `<li><strong>${msg.sender}:</strong> ${msg.text}</li>`;
        });
        html += '</ul>';
    }
    html += '<span class="close" data-modal="chatHistoryModal">&times;</span>';
    chatHistoryModalContent.innerHTML = html;
}


// ===== Modal functionality =====
document.addEventListener('DOMContentLoaded', () => {
    const chatHistoryBtn = document.getElementById('chatHistoryBtn');
    const settingsBtn = document.getElementById('settingsBtn');

    const chatHistoryModal = document.getElementById('chatHistoryModal');
    const settingsModal = document.getElementById('settingsModal');

    // Open Chat History modal
    chatHistoryBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loadChatHistory();
        chatHistoryModal.style.display = 'flex';
    });

    // Open Settings modal
    settingsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loadSettings();
        settingsModal.style.display = 'flex';
    });

    // Close buttons & clicking outside modal
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('close')) {
            const modalId = e.target.getAttribute('data-modal');
            document.getElementById(modalId).style.display = 'none';
        }
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
});

// ===== LOAD SETTINGS =====
function loadSettings() {
    const settingsModalContent = document.querySelector('#settingsModal .modal-content');

    // Get saved settings or defaults
    const settings = JSON.parse(localStorage.getItem("chatSettings")) || { theme: "light", notifications: true };

    // Build modal HTML dynamically
    let html = `
        <h2>Settings</h2>
        <label>
            Theme:
            <select id="themeSelect">
                <option value="light" ${settings.theme === "light" ? "selected" : ""}>Light</option>
                <option value="dark" ${settings.theme === "dark" ? "selected" : ""}>Dark</option>
            </select>
        </label>
        <br><br>
        <label>
            Notifications:
            <input type="checkbox" id="notificationsCheckbox" ${settings.notifications ? "checked" : ""}>
        </label>
        <br><br>
        <button id="saveSettingsBtn">Save Settings</button>
        <span class="close" data-modal="settingsModal">&times;</span>
    `;
    settingsModalContent.innerHTML = html;

    // Add event listener to save button
    document.getElementById('saveSettingsBtn').addEventListener('click', () => {
        const newSettings = {
            theme: document.getElementById('themeSelect').value,
            notifications: document.getElementById('notificationsCheckbox').checked
        };
        localStorage.setItem("chatSettings", JSON.stringify(newSettings));
        alert("Settings saved!");
        settingsModal.style.display = 'none';

        // Optionally, apply theme immediately
        applyTheme(newSettings.theme);
    });
}

// ===== APPLY THEME =====
function applyTheme(theme) {
    if (theme === "dark") document.body.classList.add("dark-mode");
    else document.body.classList.remove("dark-mode");
}

// ===== INITIALIZE THEME ON PAGE LOAD =====
// document.addEventListener('DOMContentLoaded', () => {
//     const savedSettings = JSON.parse(localStorage.getItem("chatSettings")) || { theme: "light" };
//     applyTheme(savedSettings.theme);
// });

// ===== DARK MODE CSS IN JS =====
// ===== DARK MODE CSS IN JS (High-Quality Colors) =====
(function addDarkModeCSS() {
    const css = `
        body.dark-mode { background: #121212; color: #E5E5E5; font-family: Arial, sans-serif; }
        body.dark-mode .chat-main { background: #1F1F1F; }
        body.dark-mode .chat-header { background: #2C2C2C; color: #FFFFFF; border-bottom: 1px solid #333; }
        body.dark-mode .chat-header h2 { background: #2C2C2C; color: #FFFFFF; border-bottom: 1px solid #333; }
        body.dark-mode .chat-header p { background: #2C2C2C; color: #FFFFFF; border-bottom: 1px solid #333; }
        body.dark-mode .chat-messages { background: #1F1F1F; color: #E5E5E5; }
        body.dark-mode .chat-input-container { background: #2A2A2A; border-top: 1px solid #444; }
        body.dark-mode .chat-input-container input { background: #1F1F1F; color: #E5E5E5; border: 1px solid #444; }
        body.dark-mode .chat-input-container button { background: #6200EE; color: #FFFFFF; border: none; transition: 0.3s; }
        body.dark-mode .chat-input-container button:hover { background: #7C4DFF; }
        body.dark-mode .chat-msg.user { background: #6200EE; color: #FFFFFF; }
        body.dark-mode .chat-msg.bot { background: #2C2C2C; color: #E5E5E5; }
        body.dark-mode .modal-content { background: #1F1F1F; color: #E5E5E5; border: 1px solid #333; }
        body.dark-mode select, body.dark-mode input[type="checkbox"] { background: #2A2A2A; color: #E5E5E5; border: 1px solid #444; }
        body.dark-mode ul { color: #E5E5E5; }
        body.dark-mode .close { color: #FFFFFF; }
    `;
    const style = document.createElement('style');
    style.id = 'darkModeStyles';
    style.innerHTML = css;
    document.head.appendChild(style);
})();


// ===== DARK MODE TOGGLE BUTTON =====
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (!themeToggleBtn) return;

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        // Save current theme to localStorage
        const isDark = document.body.classList.contains('dark-mode');
        const settings = JSON.parse(localStorage.getItem("chatSettings")) || {};
        settings.theme = isDark ? "dark" : "light";
        localStorage.setItem("chatSettings", JSON.stringify(settings));
    });
});


