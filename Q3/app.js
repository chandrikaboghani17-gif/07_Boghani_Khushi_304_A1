const readline = require("readline");
const reply = require("./chatbot");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("===== Domain Specific Chatbot =====");
console.log("Ask: hello, course, college, or bye");

function chat() {
    rl.question("You: ", (question) => {
        console.log("Bot:", reply(question));

        if (question.toLowerCase() === "bye") {
            rl.close();
        } else {
            chat();
        }
    });
}

chat();