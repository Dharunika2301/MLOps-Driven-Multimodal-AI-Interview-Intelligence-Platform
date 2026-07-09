eye_contact = 85
communication_score = 90
emotion_score = 80
head_pose_score = 85

final_score = (
    eye_contact * 0.30 +
    communication_score * 0.30 +
    emotion_score * 0.20 +
    head_pose_score * 0.20
)

print("Final Interview Score:", round(final_score, 2))