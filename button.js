
  // Grab your input and chat functions
  const userInput = document.getElementById("user-input"); // make sure your input has id="user-input"
  const sendBtn = document.getElementById("send-btn");     // optional if you have a send button
  const chatBox = document.getElementById("chat-container"); // your chat bubble container

  // Your existing sendMessage function
  function sendMessage() {
      const message = userInput.value.trim();
      if (!message) return;

      // Add user bubble
      addChatBubble(message, "user");

      // Clear input
      userInput.value = "";

      // AI response after delay
      setTimeout(() => {
          const aiReply = getAIResponse(message);
          addChatBubble(aiReply, "ai");
      }, 500);
  }

  // Make suggestion buttons clickable
  const suggestionButtons = document.querySelectorAll(".suggestions button");

  suggestionButtons.forEach(button => {
      button.addEventListener("click", () => {
          // Set input to button text
          userInput.value = button.textContent.trim();

          // Trigger sending message
          sendMessage();
      });
  });
