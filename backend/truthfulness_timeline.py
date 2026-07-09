from deception_score import get_deception_risk


def get_truthfulness_timeline(video_path):

    timeline = []

    risks = [10, 25, 40, 65, 30, 15]

    time = 300

    for risk in risks:

        timeline.append({
            "time": time,
            "risk": risk
        })

        time += 300

    return timeline