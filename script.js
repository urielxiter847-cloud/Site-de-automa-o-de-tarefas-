function sendMessage() {
      const input = document.getElementById('user-input');
        const chatBox = document.getElementById('chat-box');

          const userText = input.value.trim();
            if (!userText) return;

              // Adiciona a mensagem do usuário
                const userMsg = document.createElement('div');
                  userMsg.classList.add('message', 'user-message');
                    userMsg.textContent = userText;
                      chatBox.appendChild(userMsg);

                        // Simula resposta da IA
                          const aiMsg = document.createElement('div');
                            aiMsg.classList.add('message', 'ai-message');
                              aiMsg.textContent = "Estou pensando..."; // Resposta temporária
                                chatBox.appendChild(aiMsg);

                                  // Scroll automático
                                    chatBox.scrollTop = chatBox.scrollHeight;

                                      // Aqui você pode substituir pelo uso de API real
                                        setTimeout(() => {
                                            aiMsg.textContent = `Você perguntou: "${userText}". A IA ainda está sendo treinada para responder.`;
                                              }, 1000);

                                                input.value = "";
                                                }
}