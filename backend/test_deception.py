from deception_score import get_deception_risk

score = get_deception_risk(
    30,
    50,
    "fear",
    "LEFT"
)

print(
    "Lie Risk:",
    score
)