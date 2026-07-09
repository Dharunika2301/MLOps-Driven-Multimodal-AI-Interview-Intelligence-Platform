import os

import google.generativeai as genai
import json

# ==========================
# GEMINI API CONFIGURATION
# ==========================

genai.configure(
    API_KEY = os.getenv("GEMINI_API_KEY")
)

# ==========================
# LOAD GEMINI MODEL
# ==========================

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

# ==========================
# ANALYZE INTERVIEW ANSWER
# ==========================

def analyze_answer(transcript):

    try:

        prompt = f"""
You are an expert HR interviewer.

Analyze the following interview answer.

Answer:
{transcript}

Return ONLY JSON in this format:

{{
    "confidence_score": 0,
    "technical_depth": 0,
    "grammar_score": 0,
    "communication_score": 0,
    "strengths": [],
    "weaknesses": [],
    "recommendation": ""
}}
"""

        response = model.generate_content(
            prompt
        )

        import json

        cleaned = response.text.replace(
            "```json",
            ""
        ).replace(
            "```",
            ""
        )

        return json.loads(cleaned)

    except Exception as e:

        print("Gemini Analysis Error:", e)

        return json.dumps(
            {
                "confidence_score": 0,
                "technical_depth": 0,
                "grammar_score": 0,
                "communication_score": 0,
                "strengths": [
                    "Analysis Failed"
                ],
                "weaknesses": [
                    str(e)
                ],
                "recommendation":
                    "Unable To Analyze"
            },
            indent=4
        )


# ==========================
# TEST
# ==========================

if __name__ == "__main__":

    transcript = """
Hello, I am Dharunika from Chennai Institute of Technology.

I developed an AI Interview Intelligence Platform using
DeepFace, Whisper AI, Gemini AI, OpenCV and Twilio.

The platform analyzes candidate behavior and
provides hiring recommendations.
"""

    result = analyze_answer(
        transcript
    )

    print("\n===== GEMINI ANALYSIS =====\n")
    print(result)