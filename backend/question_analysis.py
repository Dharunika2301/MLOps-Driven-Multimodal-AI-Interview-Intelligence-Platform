def analyze_question_risk(
    question,
    deception_risk,
    stress_level
):

    if (
        deception_risk > 60
        and stress_level == "HIGH"
    ):
        return {
            "question": question,
            "risk": "HIGH"
        }

    elif deception_risk > 30:
        return {
            "question": question,
            "risk": "MEDIUM"
        }

    return {
        "question": question,
        "risk": "LOW"
    }