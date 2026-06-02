import { useState } from "react";
import { chatbotAPI } from "../services/api";
import { Link } from "react-router-dom";

function ChatPage() {

    const [question, setQuestion] = useState("");

    const [answer, setAnswer] = useState("");

    const askQuestion = async () => {

        try {

            const response = await chatbotAPI.post(
                "/chatbot/ask",
                {
                    question: question
                }
            );

            setAnswer(response.data.answer);

        } catch (error) {

            console.log(error);

            alert("Chatbot request failed");
        }
    };

    return (
        <div style={{ padding: "30px" }}>
            <Link to="/dashboard">
                <button>Back to Dashboard</button>
            </Link>

            <br /><br />

            <h1>AI Chatbot</h1>

            <input
                type="text"
                placeholder="Ask Question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
            />

            <br /><br />

            <button onClick={askQuestion}>
                Ask
            </button>

            <br /><br />

            <h3>Answer:</h3>

            <p>{answer}</p>

        </div>
    );
}

export default ChatPage;