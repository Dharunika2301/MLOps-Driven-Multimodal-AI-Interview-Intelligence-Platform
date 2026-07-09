import sounddevice as sd
import soundfile as sf

duration = 10  # seconds
sample_rate = 44100

print("Recording started...")

audio = sd.rec(
    int(duration * sample_rate),
    samplerate=sample_rate,
    channels=1
)

sd.wait()

print("Recording completed.")

sf.write(
    "interview_audio.wav",
    audio,
    sample_rate
)

print("Audio saved as interview_audio.wav")