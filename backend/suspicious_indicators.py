def get_suspicious_indicators(
    blink_count,
    eye_contact,
    emotion,
    head_pose
):

    indicators = []

    if blink_count > 20:
        indicators.append(
            "Excessive blinking detected"
        )

    if eye_contact < 70:
        indicators.append(
            "Low eye contact detected"
        )

    if emotion == "fear":
        indicators.append(
            "Fear emotion detected"
        )

    if emotion == "sad":
        indicators.append(
            "Sad emotion detected"
        )

    if head_pose != "CENTER":
        indicators.append(
            "Head turned away"
        )

    return indicators