// GET ELEMENTS
const emptyState = document.getElementById("emptyState");
const chatContainer = document.getElementById("chatContainer");
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// ATTACH EVENT LISTENER (THIS WAS MISSING)
sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  console.log("Send button clicked");

  const text = userInput.value.trim();
  if (!text) return;

  if (!chatContainer.classList.contains("active")) {
    emptyState.classList.add("hidden");
    chatContainer.classList.remove("hidden");
    chatContainer.classList.add("active");
  }

  addMessage("You", text, "user");
  userInput.value = "";

  const thinkingMsg = addMessage("CareerGPT", "Thinking...", "bot");

  try {
    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text })
    });

    const data = await response.json();
    thinkingMsg.innerHTML =
      `<strong>CareerGPT:</strong> ${data.reply}`;

  } catch (error) {
    thinkingMsg.innerHTML =
      "<strong>CareerGPT:</strong> Server error.";
  }
}

function addMessage(sender, text, type) {
  const msg = document.createElement("div");
  msg.classList.add("message", type);
  msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}
