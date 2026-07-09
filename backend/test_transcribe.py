import whisper

model = whisper.load_model("base")

result = model.transcribe(
    "uploads/candidate_answer.mp3.mp3"
)

print("\nTranscript:\n")
print(result["text"])