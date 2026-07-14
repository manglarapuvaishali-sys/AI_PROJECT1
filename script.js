function sendMessage() {
    let input = document.getElementById("userInput").value;
    let chatbox = document.getElementById("chatbox");

    if (input.trim() === "") return;

    chatbox.innerHTML += "<div class='user'>" + input + "</div>";

    let response = getBotResponse(input.toLowerCase());
    chatbox.innerHTML += "<div class='bot'>" + response + "</div>";

    document.getElementById("userInput").value = "";
    chatbox.scrollTop = chatbox.scrollHeight;
}

function getBotResponse(input) {
    if (input.includes("hello") || input.includes("hi")) {
        return "Hello! 👋 How can I help you?";
    }
    else if (input.includes("how are you")) {
        return "I'm just a bot, but I'm doing great! 😊";
    }
    else if (input.includes("your name")) {
        return "I am DecodeLabs AI Bot 🤖";
    }
    else if (input.includes("bye") || input.includes("exit")) {
        return "Goodbye! Have a nice day 👋";
    }
    else {
        return "Sorry, I don't understand that.";
    }
}