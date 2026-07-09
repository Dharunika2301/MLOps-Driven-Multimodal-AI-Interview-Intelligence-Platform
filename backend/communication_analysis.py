with open("transcript.txt", "r", encoding="utf-8") as f:
    text = f.read()

words = text.split()

word_count = len(words)

filler_words = [
    "um",
    "uh",
    "like",
    "actually",
    "basically"
]

filler_count = 0

for word in words:
    if word.lower().strip(".,!?") in filler_words:
        filler_count += 1

communication_score = max(
    0,
    min(
        100,
        100 - (filler_count * 5)
    )
)

print("\nTranscript:")
print(text)

print("\nWords Spoken:", word_count)
print("Filler Words:", filler_count)
print("Communication Score:", communication_score, "/100")