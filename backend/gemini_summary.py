import os
from dotenv import load_dotenv
import google.generativeai as genai

# Load .env
load_dotenv()

# Read API Key
API_KEY = os.getenv("GEMINI_API_KEY")

if API_KEY is None:
    raise ValueError("GEMINI_API_KEY not found in .env")

# Configure Gemini
genai.configure(api_key=API_KEY)

# Load Model
model = genai.GenerativeModel("gemini-2.5-flash")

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