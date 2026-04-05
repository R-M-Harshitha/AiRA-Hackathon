document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggle-chat-btn');
    const closeBtn = document.getElementById('close-chat-btn');
    const chatWindow = document.getElementById('ai-chat-window');
    
    const form = document.getElementById('ai-chat-form');
    const input = document.getElementById('ai-chat-input');
    const submitBtn = document.getElementById('ai-chat-submit');
    const messagesBox = document.getElementById('ai-chat-messages');

    let chatHistory = [];

    // Toggle logic
    function openChat() {
        chatWindow.classList.remove('scale-0', 'opacity-0');
        chatWindow.classList.add('scale-100', 'opacity-100');
        input.focus();
    }
    
    function closeChat() {
        chatWindow.classList.remove('scale-100', 'opacity-100');
        chatWindow.classList.add('scale-0', 'opacity-0');
    }

    toggleBtn.addEventListener('click', openChat);
    closeBtn.addEventListener('click', closeChat);

    // Append Msg Function
    function appendMessage(role, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = "flex flex-col items-" + (role === 'user' ? "end" : "start");
        
        const bubble = document.createElement('div');
        bubble.className = role === 'user' 
            ? "bg-navy-900 text-white rounded-2xl rounded-tr-sm px-4 py-2 max-w-[85%] text-sm shadow-sm"
            : "bg-blue-100 text-blue-900 rounded-2xl rounded-tl-sm px-4 py-2 max-w-[85%] text-sm shadow-sm";
        
        // Basic Markdown render for bolding
        bubble.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
        
        msgDiv.appendChild(bubble);
        messagesBox.appendChild(msgDiv);
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    // Handle typing spinner
    function toggleTyping(show) {
        if (show) {
            const typingDiv = document.createElement('div');
            typingDiv.id = "typing-indicator";
            typingDiv.className = "flex flex-col items-start";
            typingDiv.innerHTML = `
                <div class="bg-gray-200 text-gray-500 rounded-2xl rounded-tl-sm px-4 py-2 text-sm shadow-sm flex space-x-1 items-center">
                    <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                    <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                </div>`;
            messagesBox.appendChild(typingDiv);
            messagesBox.scrollTop = messagesBox.scrollHeight;
        } else {
            const ind = document.getElementById('typing-indicator');
            if (ind) ind.remove();
        }
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = input.value.trim();
        if(!msg) return;

        appendMessage('user', msg);
        input.value = '';
        submitBtn.disabled = true;
        toggleTyping(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: msg, history: chatHistory })
            });
            
            const data = await response.json();
            toggleTyping(false);
            submitBtn.disabled = false;
            
            if (data.reply) {
                appendMessage('ai', data.reply);
                // Update basic history to maintain some context array
                chatHistory.push({ role: "user", content: msg });
                chatHistory.push({ role: "assistant", content: data.reply });
            } else {
                appendMessage('ai', "I'm sorry, I encountered an error checking my safety protocols.");
            }
        } catch (error) {
            toggleTyping(false);
            submitBtn.disabled = false;
            appendMessage('ai', "Warning: Connection to AI core lost.");
        }
    });
});
