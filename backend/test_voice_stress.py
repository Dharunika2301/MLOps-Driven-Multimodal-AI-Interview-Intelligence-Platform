from audio_extractor import extract_audio
from voice_stress import get_voice_stress

video_path = "uploads/WIN_20260114_10_23_19_Pro.mp4"

extract_audio(
    video_path,
    "test_audio.wav"
)

result = get_voice_stress(
    "test_audio.wav"
)

print(
    "Voice Stress:",
    result
)