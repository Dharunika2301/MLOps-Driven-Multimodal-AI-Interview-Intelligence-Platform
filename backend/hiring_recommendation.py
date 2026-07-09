def get_hiring_recommendation(
    final_score,
    deception_risk,
    communication_score,
    stress_level
):

    if (
        final_score >= 80 and
        deception_risk < 30 and
        communication_score >= 70 and
        stress_level == "LOW"
    ):
        return "STRONG HIRE"

    elif (
        final_score >= 60 and
        deception_risk < 50
    ):
        return "HIRE WITH CAUTION"

    return "REJECT"