import cv2
import dlib


def get_eye_contact_score(video_path):

    detector = dlib.get_frontal_face_detector()

    cap = cv2.VideoCapture(video_path)

    total_frames = 0
    eye_contact_frames = 0
    frame_number = 0

    print("Analyzing Eye Contact...")

    while True:

        ret, frame = cap.read()

        if not ret:
            break

        frame_number += 1

        # Process every 10th frame
        if frame_number % 10 != 0:
            continue

        if frame_number % 100 == 0:
            print(f"Processed {frame_number} frames")

        total_frames += 1

        gray = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2GRAY
        )

        faces = detector(gray)

        if len(faces) > 0:
            eye_contact_frames += 1

    cap.release()

    if total_frames == 0:
        return 0

    percentage = (
        eye_contact_frames /
        total_frames
    ) * 100

    print("Total Frames:", total_frames)
    print("Eye Contact Frames:", eye_contact_frames)
    print("Eye Contact Percentage:", percentage)

    return round(percentage, 1)