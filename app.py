from flask import Flask, request, jsonify
from flask_cors import CORS
from openai import OpenAI
import os

app = Flask(__name__)
CORS(app)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

@app.route("/api/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()
        user_msg = data.get("message", "")

        if not user_msg:
            return jsonify({"error": "No message provided"}), 400

        # Correct API for openai>=1.0.0
        completion = client.responses.create(
            model="gpt-4o-mini",
            input=user_msg
        )

        reply = completion.output_text

        return jsonify({"reply": reply})

    except Exception as e:
        print("Backend error:", e)   # IMPORTANT
        return jsonify({"error": str(e)}), 500


@app.route("/")
def home():
    return "Flask is running. Your frontend must call /api/chat."

if __name__ == "__main__":
    app.run(debug=True)
