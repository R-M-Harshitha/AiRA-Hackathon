document.addEventListener('DOMContentLoaded', () => {
    const triggerBtn = document.getElementById('triggerChatbotBtn');
    const chatContainer = document.getElementById('chatContainer');
    
    if(!triggerBtn || !chatContainer) return;

    triggerBtn.addEventListener('click', () => {
        triggerBtn.disabled = true;
        triggerBtn.innerHTML = "Thinking...";
        
        // Setup Chat UI
        chatContainer.innerHTML = '';
        chatContainer.className = "max-w-xl mx-auto mb-8 bg-gray-50 border border-gray-200 rounded-lg p-6 shadow-inner h-64 overflow-y-auto hidden";
        chatContainer.classList.remove('hidden');

        // Typing Effect Mock
        setTimeout(() => {
            appendMessage('AiRA Intelligence', 'I noticed there is no direct viable continuous path based on the selected mode of transport constraints. Generating logic alternatives...', 'bg-blue-100 text-blue-900 border-blue-200');
        }, 600);

        setTimeout(() => {
            let altHtml = '<ul class="list-none space-y-4">';
            if(window.routeAlternatives && window.routeAlternatives.length > 0) {
                window.routeAlternatives.forEach(alt => {
                    altHtml += `<li class="bg-white border p-3 rounded shadow-sm border-gray-200">
                                  <div class="font-bold text-gray-800">${alt.leg}</div>
                                  <div class="text-sm text-gray-500 mt-1">Distance: ${alt.distance} | Time: ${alt.time}</div>
                                </li>`;
                });
            } else {
                altHtml += '<li>No dynamic routing alternatives found in the dataset.</li>';
            }
            altHtml += '</ul><div class="mt-4"><p class="text-sm font-semibold text-gray-700 italic">Click "Continue Journey" above to proceed with the first leg.</p></div>';
            
            appendMessage('AiRA Intelligence', 'Here are the recommended alternative legs:<br><br>' + altHtml, 'bg-green-50 text-green-900 border-green-200 mt-4');
            triggerBtn.innerHTML = "Simulate Alternatives";
            triggerBtn.disabled = false;
        }, 2100);
    });

    function appendMessage(sender, text, classes) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `p-4 mb-4 rounded-lg border ${classes}`;
        msgDiv.innerHTML = `<p class="font-bold mb-2 flex items-center"><svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-2 0c0 .99-.5-1.99-1.3-2.67C14.7 7.3 13.9 7 13 7s-1.7.3-2.4.67-1.3 1.68-1.3 2.67V11c0 1 .4 1.9 1 2.5a4.3 4.3 0 002.7 1.2c1.2 0 2.2-.4 2.7-1.2.6-.6 1-1.5 1-2.5v-1c0-.98-.5-1.98-1.3-2.66A3.9 3.9 0 0013 7a3.9 3.9 0 00-2.4.66C9.8 8.35 9 9.35 9 10.33V11c0 1 .4 1.9 1 2.5a4.3 4.3 0 002.7 1.2c1.2 0 2.2-.4 2.7-1.2.6-.6 1-1.5 1-2.5v-1h2z" clip-rule="evenodd"></path></svg>${sender}</p><div class="text-md">${text}</div>`;
        chatContainer.appendChild(msgDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
});
