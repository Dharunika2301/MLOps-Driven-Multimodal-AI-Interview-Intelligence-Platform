import os

import google.generativeai as genai

genai.configure(
    API_KEY = os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

def generate_summary(transcript):

    prompt = f"""
    Summarize this interview in 3 professional lines.

    Interview:
    {transcript}

    Give only the summary.
    """

    response = model.generate_content(
        prompt
    )

    return response.text