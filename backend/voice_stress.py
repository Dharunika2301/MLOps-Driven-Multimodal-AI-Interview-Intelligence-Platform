import librosa
import numpy as np


def get_voice_stress(audio_path):

    y, sr = librosa.load(
        audio_path,
        sr=None
    )

    pitches, magnitudes = librosa.piptrack(
        y=y,
        sr=sr
    )

    pitch_values = pitches[
        pitches > 0
    ]

    if len(pitch_values) == 0:
        return "LOW"

    avg_pitch = np.mean(
        pitch_values
    )

    print(
        "Average Pitch =",
        avg_pitch
    )

    if avg_pitch > 250:
        return "HIGH"

    elif avg_pitch > 180:
        return "MEDIUM"

    else:
        return "LOW"