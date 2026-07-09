import librosa

audio_file = "interview_audio.wav"

y, sr = librosa.load(audio_file)

duration = librosa.get_duration(y=y, sr=sr)

print(f"Duration: {duration:.2f} seconds")

energy = abs(y).mean()

print(f"Voice Energy: {energy:.4f}")