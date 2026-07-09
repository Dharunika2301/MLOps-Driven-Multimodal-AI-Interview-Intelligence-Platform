def get_stress_level(
    blink_count,
    emotion,
    communication_score
):

    stress = 0

    if blink_count > 20:
        stress += 30

    if emotion == "fear":
        stress += 40

    if emotion == "sad":
        stress += 20

    if communication_score < 70:
        stress += 30

    if stress >= 70:
        return "HIGH"

    elif stress >= 40:
        return "MEDIUM"

    else:
        return "LOW"