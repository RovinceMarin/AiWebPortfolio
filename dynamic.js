const heroTitle = document.getElementById("hero-title");
let firstMessageSent = false; // Track if first input is made

function handleSendMessage(msg = null) {
    const message = msg || inputField.value.trim();
    if (!message) return;

    addChatBubble(message, "user");
    inputField.value = "";

    // On first message, change UI
    if (!firstMessageSent) {
        firstMessageSent = true;

        // Change header text
        heroTitle.textContent = "Welcome to my Portfolio";

        // Expand chat container smoothly
        chatBox.style.transition = "max-height 0.5s ease";
        chatBox.style.maxHeight = "500px"; // new expanded height
    }

    // Show typing
    showTyping();

    // AI reply after delay
    setTimeout(() => {
        hideTyping();
        const aiReply = generateAIResponse(message);
        addChatBubble(aiReply, "ai");
    }, 1000);
}
