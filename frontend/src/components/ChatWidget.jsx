import { useState } from "react";
import { chatbotAPI } from "../services/api";

function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);

    const askQuestion = async () => {
        if (question.trim() === "") {
            return;
        }

        const userQuestion = question;

        setMessages([
            ...messages,
            {
                sender: "User",
                text: userQuestion
            }
        ]);

        setQuestion("");

        try {
            const response = await chatbotAPI.post("/chatbot/ask", {
                question: userQuestion
            });

            setMessages((prevMessages) => [
                ...prevMessages,
                {
                    sender: "AI",
                    text: response.data.answer
                }
            ]);

        } catch (error) {
            setMessages((prevMessages) => [
                ...prevMessages,
                {
                    sender: "AI",
                    text: "Chatbot service is not available."
                }
            ]);
        }
    };

    return (
        <div>
            <button
                onClick={() => setOpen(!open)}
                style={{
                    position: "fixed",
                    bottom: "20px",
                    right: "20px",
                    padding: "12px",
                    borderRadius: "50%"
                }}
            >
                AI
            </button>

            {open && (
                <div
                    style={{
                        position: "fixed",
                        bottom: "70px",
                        right: "20px",
                        width: "320px",
                        height: "400px",
                        border: "1px solid black",
                        background: "white",
                        padding: "15px",
                        overflowY: "auto"
                    }}
                >
                    <h3>AI Chatbot</h3>

                    <div>
                        {messages.map((msg, index) => (
                            <p key={index}>
                                <b>{msg.sender}:</b> {msg.text}
                            </p>
                        ))}
                    </div>

                    <input
                        type="text"
                        placeholder="Ask question"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                    />

                    <br /><br />

                    <button onClick={askQuestion}>
                        Ask
                    </button>
                </div>
            )}
        </div>
    );
}

export default ChatWidget;