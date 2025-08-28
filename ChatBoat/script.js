const chatBody = document.getElementById("chatBody");
const userInput = document.getElementById("userInput");

function sendMessage() {
  const message = userInput.value.trim();
  if (message === "") return;

  appendMessage("user", message);
  userInput.value = "";

  // Simulate bot response after delay
  setTimeout(() => {
    botReply(message);
  }, 800);
}

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function botReply(userMsg) {
  let response = "I'm just a simple bot 😅";

  // Basic replies
  const lower = userMsg.toLowerCase();
  if (lower.includes("hello") || lower.includes("hi")) {
    response = "Hello! 👋 How can I help you?";
  } else if (lower.includes("how are you")) {
    response = "I'm doing great! Thanks for asking 😊";
  } else if (lower.includes("bye")) {
    response = "Goodbye! Have a great day! 👋";
  }

  appendMessage("bot", response);
}

// Allow pressing Enter to send
userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") sendMessage();
});