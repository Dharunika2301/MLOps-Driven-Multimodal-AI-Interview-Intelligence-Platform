from speech_to_text import get_communication_score
from gemini_answer_analyzer import analyze_answer

print("Starting Interview Analysis...")

# Convert audio to text
speech_result = get_communication_score(
    "uploads/candidate_answer.mp3.mp3"
)

# Get transcript
transcript = speech_result["transcript"]

print("\n")
print("=" * 50)
print("INTERVIEW TRANSCRIPT")
print("=" * 50)
print("\n")

print(transcript)

print("\n")
print("=" * 50)
print("GEMINI AI ANALYSIS")
print("=" * 50)
print("\n")

# Analyze transcript using Gemini
analysis = analyze_answer(
    transcript
)

print(analysis)

print("\n")
print("=" * 50)
print("ANALYSIS COMPLETED")
print("=" * 50)