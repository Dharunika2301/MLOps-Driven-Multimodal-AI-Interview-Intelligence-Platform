from deepface import DeepFace
import cv2


def get_emotion(video_path):

    cap = cv2.VideoCapture(video_path)

    emotion_count = {}

    frame_number = 0

    while True:

        ret, frame = cap.read()

        if not ret:
            break

        frame_number += 1

        # Analyze every 30th frame
        if frame_number % 30 != 0:
            continue

        try:

            result = DeepFace.analyze(
                frame,
                actions=["emotion"],
                enforce_detection=False
            )

            emotion = result[0]["dominant_emotion"]

            emotion_count[emotion] = (
                emotion_count.get(emotion, 0) + 1
            )

        except:
            pass

    cap.release()

    if not emotion_count:
        return "Neutral"

    return max(
        emotion_count,
        key=emotion_count.get
    )


if __name__ == "__main__":

    print(
        get_emotion(
            "uploads/test.mp4"
        )
    )