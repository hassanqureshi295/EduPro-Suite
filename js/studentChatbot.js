document.addEventListener('DOMContentLoaded', () => {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const input = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    const messages = document.getElementById('chatbot-messages');

    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.style.display = 'flex';
    });

    chatbotClose.addEventListener('click', () => {
        chatbotWindow.style.display = 'none';
    });

    function appendMessage(msg, sender) {
        const div = document.createElement('div');
        div.classList.add('message');
        if(sender === 'user') div.classList.add('user-message');
        else div.classList.add('bot-message');
        div.textContent = msg;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    function botResponse(userMsg) {
        userMsg = userMsg.toLowerCase().trim();

        if (userMsg.includes('gpa')) return "You can calculate your GPA on the GPA Calculator page.";
        if (userMsg.includes('schedule')) return "Your class schedule is available in your profile or timetable section.";
        if (userMsg.includes('todo') || userMsg.includes('task')) return "Open the To-Do Manager to track and manage your tasks.";
        if (userMsg.includes('help') || userMsg.includes('commands')) return "Try asking about GPA, schedule, tasks, or any student-related query.";
        return "I'm a student assistant bot. I can answer about GPA, schedule, and tasks.";
    }

    function sendMessage() {
        const msg = input.value.trim();
        if (!msg) return;
        appendMessage(msg, 'user');
        input.value = '';
        setTimeout(() => appendMessage(botResponse(msg), 'bot'), 500);
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
});
