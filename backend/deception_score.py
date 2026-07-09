import joblib


model = joblib.load(
    "lie_model.pkl"
)


def get_deception_risk(
    blink_count,
    eye_contact,
    emotion,
    head_pose
):

    stress = 0

    if emotion in [
        "fear",
        "sad",
        "angry"
    ]:
        stress = 1

    prediction = model.predict(
        [[
            blink_count,
            eye_contact,
            stress
        ]]
    )[0]

    probability = model.predict_proba(
        [[
            blink_count,
            eye_contact,
            stress
        ]]
    )[0][1]

    risk_score = round(
        probability * 100,
        1
    )

    return risk_score