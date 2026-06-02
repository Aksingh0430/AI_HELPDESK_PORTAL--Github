from flask import Flask, request, jsonify
from flask_cors import CORS
import oracledb
import os
from groq import Groq
from dotenv import load_dotenv
load_dotenv()
app = Flask(__name__)
CORS(app)

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def get_connection():
    dsn = f"{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_SERVICE')}"

    return oracledb.connect(
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        dsn=dsn
    )


@app.route("/")
def home():
    return {
        "message": "AI Chatbot Service Running"
    }


def search_faq_context(question):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT question, answer, category
        FROM FAQS
    """)

    faqs = []

    for row in cursor:
        faq_question = row[0]
        faq_answer = row[1].read()
        faq_category = row[2]

        faqs.append({
            "question": faq_question,
            "answer": faq_answer,
            "category": faq_category
        })

    cursor.close()
    conn.close()

    user_question = question.lower().replace("?", "").replace("'", "").strip()

    stop_words = [
        "how", "do", "i", "is", "the", "a", "an", "to",
        "can", "my", "of", "for", "with", "in", "on"
    ]

    user_words = [
        word for word in user_question.split()
        if word not in stop_words
    ]

    matched_faqs = []

    for faq in faqs:
        faq_question_lower = faq["question"].lower().replace("?", "").replace("'", "").strip()
        faq_category_lower = str(faq["category"]).lower()

        score = 0

        if user_question == faq_question_lower:
            score += 100

        if user_question in faq_question_lower or faq_question_lower in user_question:
            score += 50

        for word in user_words:
            if word in faq_question_lower:
                score += 10

            if word in faq_category_lower:
                score += 5

        if score >= 10:
            matched_faqs.append({
                "faq": faq,
                "score": score
            })

    matched_faqs = sorted(
        matched_faqs,
        key=lambda x: x["score"],
        reverse=True
    )

    if len(matched_faqs) == 0:
        return ""

    context_text = ""

    for item in matched_faqs[:3]:
        faq = item["faq"]

        context_text += f"""
        FAQ Question: {faq['question']} 
        FAQ Answer: {faq['answer']}
        Category: {faq['category']}
        """

    return context_text


@app.route("/chatbot/ask", methods=["POST"])
def ask_chatbot():
    data = request.get_json()
    question = data.get("question")

    faq_context = search_faq_context(question)

    if faq_context == "":
        return jsonify({
            "answer": "Sorry, I could not find an answer to your question. Please raise a support ticket.",
            "source": "default"
        })

    try:
        prompt = f"""
You are an AI-powered employee helpdesk assistant.

Use the FAQ context below to answer the employee question.
Do not answer outside the FAQ context.
Give a simple, friendly, and professional answer.

FAQ Context:
{faq_context}

Employee Question:
{question}

Answer:
"""

        groq_response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        answer = groq_response.choices[0].message.content

        return jsonify({
            "answer": answer,
            "source": "groq_rag"
        })

    except Exception as e:
        return jsonify({
            "answer": "Sorry, I could not generate an AI response right now. Please raise a support ticket.",
            "source": "error",
            "error": str(e)
        })


if __name__ == "__main__":
    app.run(host="0.0.0.0", debug=True, port=5000)