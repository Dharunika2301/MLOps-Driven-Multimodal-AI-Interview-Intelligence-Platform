import cv2
import dlib
from scipy.spatial import distance


def eye_aspect_ratio(eye):
    A = distance.euclidean(eye[1], eye[5])
    B = distance.euclidean(eye[2], eye[4])
    C = distance.euclidean(eye[0], eye[3])

    return (A + B) / (2.0 * C)

def get_blink_count(video_path):

    detector = dlib.get_frontal_face_detector()

    predictor = dlib.shape_predictor(
        "models/shape_predictor_68_face_landmarks.dat"
    )

    LEFT_EYE = [36, 37, 38, 39, 40, 41]
    RIGHT_EYE = [42, 43, 44, 45, 46, 47]

    EAR_THRESHOLD = 0.25

    blink_count = 0
    frame_counter = 0

    cap = cv2.VideoCapture(video_path)
    frame_number = 0
    print("Analyzing uploaded video...")

    while True:

        ret, frame = cap.read()

        if not ret:
            break
        frame_number += 1
        if frame_number % 10 != 0:
           continue
        if frame_number % 100 == 0:
           print(f"Processed {frame_number} frames")

        gray = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2GRAY
        )

        faces = detector(gray)

        for face in faces:

            landmarks = predictor(
                gray,
                face
            )

            left_eye = []
            right_eye = []

            for i in LEFT_EYE:
                left_eye.append(
                    (
                        landmarks.part(i).x,
                        landmarks.part(i).y
                    )
                )

            for i in RIGHT_EYE:
                right_eye.append(
                    (
                        landmarks.part(i).x,
                        landmarks.part(i).y
                    )
                )

            leftEAR = eye_aspect_ratio(left_eye)
            rightEAR = eye_aspect_ratio(right_eye)

            ear = (leftEAR + rightEAR) / 2

            if ear < EAR_THRESHOLD:
                frame_counter += 1

            else:

                if frame_counter >= 2:
                    blink_count += 1

                frame_counter = 0

    cap.release()

    return blink_count


if __name__ == "__main__":

    with open("latest_video.txt", "r") as f:
        video_path = f.read().strip()

    print(
        "Blink Count:",
        get_blink_count(video_path)
    )