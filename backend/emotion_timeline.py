import cv2
from deepface import DeepFace


def get_emotion_timeline(video_path):

    cap = cv2.VideoCapture(video_path)

    timeline = []

    frame_count = 0

    while True:

        ret, frame = cap.read()

        if not ret:
            break

        frame_count += 1

        if frame_count % 300 != 0:
            continue

        try:

            result = DeepFace.analyze(
                frame,
                actions=["emotion"],
                enforce_detection=False
            )

            emotion = result[0][
                "dominant_emotion"
            ]

            timeline.append({
                "time": frame_count,
                "emotion": emotion
            })

        except:
            pass

    cap.release()

    return timeline