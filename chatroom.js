const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.getElementById("chatMessages");

// Add message to chat window
function addMessage(content, sender = "user") {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", sender === "user" ? "user" : "other");
  messageDiv.textContent = content;
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll
}

// Dummy responses (AI/other users)
const dummyReplies = [
  "Sounds great!",
  "Let’s plan that soon.",
  "Who’s booking tickets?",
  "I’ll bring snacks for the trip!",
  "Awesome idea 😍",
  "Let’s finalize dates today.",
];

function randomReply() {
  const msg = dummyReplies[Math.floor(Math.random() * dummyReplies.length)];
  addMessage(msg, "other");
}

// Send message
sendBtn.addEventListener("click", () => {
  const text = messageInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  messageInput.value = "";

  // Simulate a response after 1 second
  setTimeout(randomReply, 1000);
});

// Press Enter to send
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendBtn.click();
  }
});
