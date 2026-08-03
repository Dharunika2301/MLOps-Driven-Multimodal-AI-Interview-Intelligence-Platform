import google.generativeai as genai

# Paste the REAL Gemini API key here
import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()   # Load .env

API_KEY = os.getenv("GEMINI_API_KEY")
if API_KEY is None:
    raise ValueError("GEMINI_API_KEY not found in .env")

genai.configure(api_key=API_KEY)
if API_KEY:
    print("✅ Gemini API Loaded Successfully")
else:
    print("❌ Gemini API Key Not Found")

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

def generate_ai_questions(resume_text):

    prompt = f"""
You are a senior technical interviewer.

Analyze this resume and generate:

1. 5 Technical Questions
2. 3 Project Questions
3. 3 Behavioral Questions
4. 2 Advanced Questions

Resume:

{resume_text}

Return only the questions.
"""

    try:

        response = model.generate_content(prompt)

        questions = response.text.split("\n")

        questions = [
            q.strip()
            for q in questions
            if q.strip()
        ]

        return questions

    except Exception as e:

        print("Gemini Error:")
        print(e)

        return [
            "Tell me about yourself.",
            "Explain one of your major projects.",
            "What challenges did you face during development?",
            "Describe your strengths and weaknesses.",
            "Why should we hire you?"
        ]