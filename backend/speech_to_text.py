import os
import whisper

# FFmpeg Path
os.environ["PATH"] += os.pathsep + r"C:\Users\dharu\Downloads\ffmpeg-8.1.1-essentials_build\ffmpeg-8.1.1-essentials_build\bin"

# Load model once
print("Loading Whisper Model...")
model = whisper.load_model("base")


def get_communication_score(audio_file="interview_audio.wav"):

    try:
        print("Transcribing Audio...")

        result = model.transcribe(audio_file)

        transcript = result["text"]

        # Save transcript
        with open(
            "transcript.txt",
            "w",
            encoding="utf-8"
        ) as f:
            f.write(transcript)

        words = transcript.split()
        word_count = len(words)

        # Communication Score
        if word_count > 120:
            score = 95
        elif word_count > 80:
            score = 90
        elif word_count > 50:
            score = 85
        elif word_count > 30:
            score = 75
        elif word_count > 15:
            score = 65
        else:
            score = 50

        return {
            "communication_score": score,
            "transcript": transcript,
            "word_count": word_count
        }

    except Exception as e:
        print("Speech Analysis Error:", e)

        return {
            "communication_score": 0,
            "transcript": "",
            "word_count": 0
        }


if __name__ == "__main__":

    result = get_communication_score(
        "uploads/candidate_answer.mp3.mp3"
    )

    print("\n========== TRANSCRIPT ==========\n")
    print(result["transcript"])

    print("\n========== ANALYSIS ==========\n")
    print("Word Count:", result["word_count"])
    print(
        "Communication Score:",
        result["communication_score"]
    )