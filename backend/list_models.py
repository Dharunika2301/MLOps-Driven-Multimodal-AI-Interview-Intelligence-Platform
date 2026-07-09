import os

import google.generativeai as genai

genai.configure(
    API_KEY = os.getenv("GEMINI_API_KEY")
)

for model in genai.list_models():
    print(model.name)