function insertEmoji() {
  const emoji = document.getElementById("emoji-picker").value;
  const input = document.getElementById("user-input");
  input.value += emoji;
  input.focus();
}

function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (message === "") return;

  appendMessage("You", message);
  const botReply = getBotReply(message.toLowerCase());
  setTimeout(() => appendMessage("Bot", botReply), 500);

  input.value = "";
}

function appendMessage(sender, text) {
  const chatBox = document.getElementById("chat-box");
  const message = document.createElement("div");
  message.innerHTML = `<strong>${sender}:</strong> ${text}`;
  message.style.marginBottom = "10px";
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function insertEmoji() {
  const emoji = document.getElementById("emoji-picker").value;
  const input = document.getElementById("user-input");
  input.value += emoji;
  input.focus();
}

function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (message === "") return;

  appendMessage("You", message);
  const botReply = getBotReply(message.toLowerCase());
  setTimeout(() => appendMessage("Bot", botReply), 500);

  input.value = "";
}

function appendMessage(sender, text) {
  const chatBox = document.getElementById("chat-box");
  const message = document.createElement("div");
  message.innerHTML = `<strong>${sender}:</strong> ${text}`;
  message.style.marginBottom = "10px";
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(message) {
  const responses = {
  "hi": "Hello! How can I assist you today?",
  "how are you": "I'm running at full speed! 🚀 How about you?",
  "fine": "That's Great!",
  "what is your name": "I’m NeoBot — your coding buddy. How can I help you?",
  "help": "You can ask me about HTML, CSS, or JavaScript!",
  "bye": "Goodbye! Come back soon 👋",
  "thanks": "You're most welcome! Have a nice day!😊"
  ""
  };
  return responses[message] || "Sorry, I didn't get that 🤖";
}

