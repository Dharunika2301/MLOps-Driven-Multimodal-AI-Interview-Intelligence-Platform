import cv2
import dlib


def get_head_pose(video_path):

    detector = dlib.get_frontal_face_detector()

    predictor = dlib.shape_predictor(
        "models/shape_predictor_68_face_landmarks.dat"
    )

    cap = cv2.VideoCapture(video_path)

    total_frames = int(
        cap.get(cv2.CAP_PROP_FRAME_COUNT)
    )

    print("Total Frames:", total_frames)

    sample_frames = 20

    step = max(
        1,
        total_frames // sample_frames
    )

    left_count = 0
    right_count = 0
    center_count = 0

    frame_number = 0

    print("Analyzing Head Pose...")

    while True:

        ret, frame = cap.read()

        if not ret:
            break

        if frame_number % step != 0:
            frame_number += 1
            continue

        gray = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2GRAY
        )

        faces = detector(gray)

        if len(faces) == 0:
            frame_number += 1
            continue

        face = faces[0]

        landmarks = predictor(
            gray,
            face
        )

        nose_x = landmarks.part(30).x

        left_face = landmarks.part(0).x

        right_face = landmarks.part(16).x

        face_center = (
            left_face + right_face
        ) // 2

        if nose_x < face_center - 15:
            left_count += 1

        elif nose_x > face_center + 15:
            right_count += 1

        else:
            center_count += 1

        frame_number += 1

    cap.release()

    print(
        "LEFT =", left_count,
        "RIGHT =", right_count,
        "CENTER =", center_count
    )

    if (
        center_count >= left_count
        and center_count >= right_count
    ):
        return "CENTER"

    elif left_count > right_count:
        return "LEFT"

    else:
        return "RIGHT"