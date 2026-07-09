import cv2
import dlib
from scipy.spatial import distance

# -------------------------------
# Blink Detection
# -------------------------------

def eye_aspect_ratio(eye):
    A = distance.euclidean(eye[1], eye[5])
    B = distance.euclidean(eye[2], eye[4])
    C = distance.euclidean(eye[0], eye[3])

    return (A + B) / (2.0 * C)

# -------------------------------
# Models
# -------------------------------

detector = dlib.get_frontal_face_detector()

predictor = dlib.shape_predictor(
    "models/shape_predictor_68_face_landmarks.dat"
)

LEFT_EYE = [36, 37, 38, 39, 40, 41]
RIGHT_EYE = [42, 43, 44, 45, 46, 47]

EAR_THRESHOLD = 0.25

blink_count = 0
frame_counter = 0

total_frames = 0
eye_contact_frames = 0

cap = cv2.VideoCapture(0)

while True:

    ret, frame = cap.read()

    if not ret:
        break

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

    faces = detector(gray)

    total_frames += 1

    for face in faces:

        eye_contact_frames += 1

        landmarks = predictor(gray, face)

        # -------------------
        # Blink Detection
        # -------------------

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

        # -------------------
        # Head Pose
        # -------------------

        nose_x = landmarks.part(30).x

        left_face = landmarks.part(0).x
        right_face = landmarks.part(16).x

        face_center = (left_face + right_face) // 2

        direction = "CENTER"

        if nose_x < face_center - 15:
            direction = "LEFT"

        elif nose_x > face_center + 15:
            direction = "RIGHT"

        # -------------------
        # Eye Contact
        # -------------------

        eye_contact = (
            eye_contact_frames /
            total_frames
        ) * 100

        # -------------------
        # Simple Interview Score
        # -------------------

        score = min(
            100,
            int(
                eye_contact * 0.7 +
                max(0, 30 - blink_count) * 1
            )
        )

        # -------------------
        # Display
        # -------------------

        cv2.putText(
            frame,
            f"Blinks: {blink_count}",
            (20, 40),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (0, 255, 0),
            2
        )

        cv2.putText(
            frame,
            f"Eye Contact: {eye_contact:.1f}%",
            (20, 80),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (255, 0, 0),
            2
        )

        cv2.putText(
            frame,
            f"Head Pose: {direction}",
            (20, 120),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (0, 255, 255),
            2
        )

        cv2.putText(
            frame,
            f"Score: {score}/100",
            (20, 160),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (0, 0, 255),
            2
        )

    cv2.imshow(
        "AI Interview Analyzer",
        frame
    )

    if cv2.waitKey(1) & 0xFF == 27:
        break

cap.release()
cv2.destroyAllWindows()