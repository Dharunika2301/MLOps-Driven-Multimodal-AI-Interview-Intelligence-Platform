from eye_contact import get_eye_contact_score

with open("latest_video.txt", "r") as f:
    video_path = f.read().strip()

score = get_eye_contact_score(video_path)

print("Eye Contact Score:", score)