import json

def get_candidate_ranking():

    try:
        with open("history.json", "r") as f:
            history = json.load(f)

    except:
        return []

    ranked = sorted(
        history,
        key=lambda x: x["final_score"],
        reverse=True
    )

    for i, candidate in enumerate(ranked):
        candidate["rank"] = i + 1

    return ranked