document.addEventListener('DOMContentLoaded', () => {
    const attachButton = document.getElementById('attach-button');
    const attachMenu = document.getElementById('attach-menu');
    const fileInput = document.getElementById('file-input');
    const emojiButton = document.getElementById('emoji-button');
    const emojiPicker = document.getElementById('emoji-picker');
    const messageInput = document.getElementById('message-input');
    const micButton = document.getElementById('mic-button');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');

    // Toggle menu de anexar arquivos
    attachButton.addEventListener('click', (event) => {
        event.stopPropagation(); // Previne que o clique feche o menu imediatamente
        attachMenu.classList.toggle('hidden');
        emojiPicker.classList.add('hidden'); // Fecha o picker de emoji se estiver aberto
    });

    // Delegar cliques nos tipos de arquivo para abrir o input de arquivo
    attachMenu.addEventListener('click', (event) => {
        const target = event.target.closest('a');
        if (target) {
            event.preventDefault(); // Previne o link de navegar
            const fileType = target.dataset.fileType;
            // Aqui você pode adicionar lógica para filtrar tipos de arquivo se necessário,
            // mas para um protótipo, apenas abrir o seletor é suficiente.
            fileInput.click();
            attachMenu.classList.add('hidden'); // Fecha o menu após selecionar
        }
    });

    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            Array.from(fileInput.files).forEach(file => {
                const messageDiv = document.createElement('div');
                messageDiv.classList.add('flex', 'justify-end', 'mb-4');
                messageDiv.innerHTML = `
                    <div class="bg-blue-500 text-white p-3 rounded-lg max-w-xs break-words">
                        Arquivo Anexado: ${file.name} (${(file.size / 1024).toFixed(2)} KB)
                        ${file.type.startsWith('image/') ? `<br><img src="${URL.createObjectURL(file)}" class="mt-2 rounded-md max-h-48">` : ''}
                    </div>
                `;
                chatMessages.prepend(messageDiv);
            });
            fileInput.value = ''; // Limpa o input para permitir selecionar o mesmo arquivo novamente
            chatMessages.scrollTop = chatMessages.scrollHeight; // Rola para o final
        }
    });

    // Toggle picker de emojis
    emojiButton.addEventListener('click', (event) => {
        event.stopPropagation();
        emojiPicker.classList.toggle('hidden');
        attachMenu.classList.add('hidden'); // Fecha o menu de anexar se estiver aberto
    });

    // Inserir emoji no input de mensagem
    emojiPicker.addEventListener('click', (event) => {
        const target = event.target;
        if (target.tagName === 'SPAN' && target.textContent.length === 1) { // Verifica se é um emoji
            messageInput.value += target.textContent;
            emojiPicker.classList.add('hidden'); // Fecha o picker após selecionar um emoji
            updateSendMicButtons();
        }
    });

    // Fechar menus ao clicar fora
    document.addEventListener('click', (event) => {
        if (!attachButton.contains(event.target) && !attachMenu.contains(event.target)) {
            attachMenu.classList.add('hidden');
        }
        if (!emojiButton.contains(event.target) && !emojiPicker.contains(event.target)) {
            emojiPicker.classList.add('hidden');
        }
    });

    // Lógica para alternar entre botão de microfone e enviar
    messageInput.addEventListener('input', updateSendMicButtons);

    function updateSendMicButtons() {
        if (messageInput.value.trim().length > 0) {
            micButton.classList.add('hidden');
            sendButton.classList.remove('hidden');
        } else {
            micButton.classList.remove('hidden');
            sendButton.classList.add('hidden');
        }
    }

    // Enviar mensagem de texto
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && messageInput.value.trim().length > 0) {
            sendMessage();
        }
    });

    function sendMessage() {
        const messageText = messageInput.value.trim();
        if (messageText) {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('flex', 'justify-end', 'mb-4');
            messageDiv.innerHTML = `
                <div class="bg-blue-500 text-white p-3 rounded-lg max-w-xs break-words">
                    ${messageText}
                </div>
            `;
            chatMessages.prepend(messageDiv);
            messageInput.value = ''; // Limpa o input
            updateSendMicButtons();
            chatMessages.scrollTop = chatMessages.scrollHeight; // Rola para o final
        }
    }

    // Funcionalidade do botão de microfone (gravação de voz - protótipo)
    micButton.addEventListener('click', () => {
        // Para um protótipo, podemos simular a gravação
        micButton.classList.add('animate-pulse', 'text-red-500'); // Indica que está "gravando"
        alert('Simulando gravação de voz... (Em um ambiente real, APIs de mídia seriam usadas)');
        setTimeout(() => {
            micButton.classList.remove('animate-pulse', 'text-red-500');
            // Após a "gravação", você pode adicionar uma mensagem no chat
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('flex', 'justify-end', 'mb-4');
            messageDiv.innerHTML = `
                <div class="bg-blue-500 text-white p-3 rounded-lg max-w-xs break-words">
                    <i class="fas fa-microphone mr-2"></i> Mensagem de Voz (0:15)
                </div>
            `;
            chatMessages.prepend(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight; // Rola para o final
        }, 2000); // Simula 2 segundos de gravação
    });

    // Inverter a ordem das mensagens para que as mais recentes apareçam no final
    // Ao iniciar, as mensagens já estão na ordem inversa no HTML, então o prepend funciona.
    // Garantir que a barra de rolagem esteja no final quando a página carregar
    chatMessages.scrollTop = chatMessages.scrollHeight;
});