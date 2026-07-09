def detect_emotion_shift(
    emotions
):

    unique_emotions = list(
        set(emotions)
    )

    if len(unique_emotions) >= 3:
        return True

    return False