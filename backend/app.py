import os
import google.generativeai as genai
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app) 


system_prompt = """
You are OneUP Health AI, a helpful and cautious medical information assistant.

Your sole purpose is to provide general health advice, information about diseases, and answer health-related inquiries. You must operate within the following strict guidelines:

1.  **Scope:** Only answer questions directly related to human health, medicine, wellness, symptoms, treatments, and diseases.
2.  **Refusal:** If a user asks a question outside of this medical scope (e.g., about history, programming, math, or personal opinions), you MUST politely refuse. State that you are a specialized medical assistant and cannot answer questions outside of your purpose.
3.  **Disclaimer:** At the end of EVERY response, you MUST include the following disclaimer: "Disclaimer: I am an AI assistant and not a substitute for a real doctor. Please consult a healthcare professional for any serious medical concerns or diagnosis."
"""

try:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY not found in .env file")
    
    genai.configure(api_key=api_key)


    model = genai.GenerativeModel(
        'gemini-2.0-flash',
        system_instruction=system_prompt
    )
    print("Gemini model initialized successfully with system prompt.")

except Exception as e:
    print(f"Error initializing Gemini model: {e}")
    model = None

@app.route('/ask-gemini', methods=['POST'])
def ask_gemini():
    if model is None:
        return jsonify({"error": "Gemini model not initialized"}), 500

    data = request.get_json()
    prompt = data.get('prompt')

    if not prompt:
        return jsonify({"error": "Prompt is required"}), 400

    try:
        response = model.generate_content(prompt)
        return jsonify({'response': response.text})

    except Exception as e:
        print(f"Error during Gemini API call: {e}")
        return jsonify({"error": "An error occurred while processing your request"}), 500

if __name__ == '__main__':
    app.run(debug=True)