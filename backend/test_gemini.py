import os

import google.generativeai as genai

API_KEY = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=API_KEY)

try:
    model = genai.GenerativeModel("gemini-2.5-flash")

    response = model.generate_content(
        "Say hello"
    )

    print(response.text)

except Exception as e:
    print("ERROR:")
    print(e)