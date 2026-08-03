from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from emotion_detection import get_emotion
from blink_detection import get_blink_count
from services.speech_service import get_communication_score
from eye_contact import get_eye_contact_score
from datetime import datetime
from pdf_generator import generate_pdf
from head_pose import get_head_pose
from deception_score import get_deception_risk
from stress_detection import get_stress_level
from emotion_shift import detect_emotion_shift
from question_analysis import analyze_question_risk
from hiring_recommendation import get_hiring_recommendation
from suspicious_indicators import get_suspicious_indicators
from audio_extractor import extract_audio
from voice_stress import get_voice_stress
from emotion_timeline import get_emotion_timeline
from truthfulness_timeline import get_truthfulness_timeline
from candidate_ranking import get_candidate_ranking
from sms_sender import send_interview_result
from services.resume_service import extract_resume_text
from question_generator import generate_questions
from gemini_question_generator import generate_ai_questions
from twilio_interview import start_interview
from gemini_answer_analyzer import (
    analyze_answer
)
from gemini_summary import (
    generate_summary
)

import os
import json

app = Flask(__name__)

# Enable CORS
CORS(app, resources={r"/*": {"origins": "*"}})

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# -------------------------
# Home Route
# -------------------------
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "AI Interview Intelligence System API Running"
    })


# -------------------------
# Upload Video
# -------------------------
@app.route("/upload", methods=["POST"])
def upload_video():

    if "video" not in request.files:
        return jsonify({
            "error":
            "No video file uploaded"
        }), 400

    candidate_name = request.form.get(
        "candidate_name",
        "Unknown Candidate"
    )

    file = request.files["video"]

    path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    file.save(path)

    with open(
        "latest_video.txt",
        "w"
    ) as f:
        f.write(path)

    with open(
        "candidate_name.txt",
        "w"
    ) as f:
        f.write(candidate_name)

    return jsonify({
        "message":
        "Video uploaded successfully",
        "filename":
        file.filename
    })

# -------------------------
# Get Latest Results
# -------------------------
@app.route("/results", methods=["GET"])
def get_results():

    try:
        with open("results.json", "r") as file:
            data = json.load(file)

        return jsonify(data)

    except FileNotFoundError:
        return jsonify({
            "error": "results.json not found"
        }), 404

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# -------------------------
# Download Report
# -------------------------
@app.route("/download-report")
def download_report():

    return send_file(
        "candidate_report.pdf",
        as_attachment=True
    )


# -------------------------
# Analyze Interview
# -------------------------
@app.route("/analyze", methods=["POST"])
def analyze_interview():

    with open("latest_video.txt", "r") as f:
        video_path = f.read().strip()
    try:
        with open(
            "candidate_name.txt",
            "r"
        ) as f:
            candidate_name = f.read().strip()

    except:
        candidate_name = "Unknown Candidate"
    extract_audio(
        video_path,
        "interview_audio.wav"
    )

    # Blink Detection
    blink_count = get_blink_count(video_path)
    print("Blink Count =", blink_count)

    # Emotion Detection
    emotion = get_emotion(video_path)
    emotion_timeline = get_emotion_timeline(
        video_path
    )
    print("Emotion =", emotion)

    # Speech Analysis
    speech_result = get_communication_score(
        "interview_audio.wav"
    )

    whisper_score = speech_result[
        "communication_score"
    ]
    transcript = speech_result[
        "transcript"
    ]
    ai_feedback = analyze_answer(
        transcript
    )
    interview_summary = generate_summary(
        transcript
    )

    communication_score = (
        ai_feedback.get(
            "communication_score",
            whisper_score
        )
    )

   
   
    print("Communication Score =", communication_score)
    voice_stress = get_voice_stress(
        "interview_audio.wav"
    )

    print(
        "Voice Stress =",
        voice_stress
    )

    # Eye Contact
    eye_contact = get_eye_contact_score(video_path)
    print("Eye Contact Score =", eye_contact)
    head_pose = get_head_pose(video_path)
    print("Head Pose =", head_pose)

    # Emotion Score Mapping
    emotion_score = {
        "happy": 90,
        "neutral": 80,
        "sad": 60,
        "angry": 50,
        "surprise": 85,
        "fear": 60
    }.get(emotion.lower(), 70)

    # Final Score
    confidence_score = (
        ai_feedback.get(
            "confidence_score",
            50
        )
    )
    deception_risk = get_deception_risk(
        blink_count,
        eye_contact,
        emotion,
        head_pose
    )

    final_score = round(
        eye_contact * 0.25 +
        communication_score * 0.25 +
        confidence_score * 0.25 +
        emotion_score * 0.15 +
        (100 - deception_risk) * 0.10,
        1
    )

    # Feedback
    feedback = []

    if eye_contact < 70:
        feedback.append(
            "Improve eye contact with the interviewer"
        )

    if communication_score < 70:
        feedback.append(
            "Improve communication skills and confidence"
        )

    if blink_count > 15:
        feedback.append(
            "Reduce excessive blinking"
        )

    if emotion == "sad":
        feedback.append(
            "Show more confidence and positive expressions"
        )

    if emotion == "angry":
        feedback.append(
            "Maintain a calm and professional expression"
        )

    if emotion == "fear":
        feedback.append(
            "Try to appear more relaxed and confident"
        )

    if len(feedback) == 0:
        feedback.append(
            "Excellent interview performance"
        )
   
    truthfulness_timeline = (
        get_truthfulness_timeline(
            video_path
        )
    )
    indicators = get_suspicious_indicators(
        blink_count,
        eye_contact,
        emotion,
        head_pose
    )

    print(
        "Deception Risk =",
        deception_risk
    )
    stress_level = get_stress_level(
        blink_count,
        emotion,
        communication_score
    )   
    emotion_shift = detect_emotion_shift(
        ["neutral", emotion]
    )
    question_result = analyze_question_risk(
        "Tell me about yourself",
        deception_risk,
        stress_level
    )
    hiring_recommendation = (
    get_hiring_recommendation(
        final_score,
        deception_risk,
        communication_score,
        stress_level
    )
)


    print(
        "Stress Level =",
        stress_level
    )

    # Results Object
    results = {
    "candidate_name": candidate_name,
    "eye_contact": eye_contact,
    "blink_count": blink_count,
    "stress_level": stress_level,
    "deception_risk": deception_risk,
    "truthfulness_timeline": truthfulness_timeline,
    "emotion_shift": emotion_shift,
    "head_pose": head_pose,
    "question_analysis": question_result,
    "hiring_recommendation": hiring_recommendation,
    "voice_stress": voice_stress,
    "emotion": emotion,
    "communication_score": communication_score,
    "final_score": final_score,
    "feedback": feedback,
    "emotion_timeline": emotion_timeline,
    "transcript": transcript,
    "interview_summary": interview_summary,
    "ai_feedback": ai_feedback,
    "suspicious_indicators": indicators,
    "timestamp": datetime.now().strftime(
        "%d-%m-%Y %H:%M:%S"
    )
}

    print(results)

    # Save Latest Result
    with open("results.json", "w") as file:
        json.dump(results, file, indent=4)

    # Save Interview History
    try:
        with open("history.json", "r") as f:
            history = json.load(f)
    except:
        history = []

    history.append(results)
    generate_pdf(results)
    send_interview_result(
    results["candidate_name"],
    results["final_score"],
    results["hiring_recommendation"],
    "+919788750085"
)

    with open("history.json", "w") as f:
        json.dump(history, f, indent=4)

    return jsonify({
        "message": "Analysis Completed"
    })


# -------------------------
# Interview History
# -------------------------
@app.route("/history", methods=["GET"])
def get_history():

    try:
        with open("history.json", "r") as f:
            history = json.load(f)

        return jsonify(history)

    except:
        return jsonify([])
@app.route("/candidate-ranking")
def candidate_ranking():

    ranking = get_candidate_ranking()

    return jsonify(ranking)
@app.route(
    "/candidate-comparison"
)
def candidate_comparison():

    try:

        with open(
            "history.json",
            "r"
        ) as f:

            history = json.load(f)

        if len(history) < 2:

            return jsonify([])

        return jsonify(
            history[-2:]
        )

    except:

        return jsonify([])
@app.route(
    "/generate-questions",
    methods=["POST"]
)
def generate_resume_questions():

    if "resume" not in request.files:

        return jsonify({
            "error":
            "No resume uploaded"
        })

    file = request.files["resume"]

    path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    file.save(path)

    resume_text = extract_resume_text(
        path
    )

    questions = generate_ai_questions(
    resume_text
    )
    import json

    with open(
        "interview_questions.json",
    "w",
    encoding="utf-8"
    ) as f:

        json.dump(
            {
                "questions": questions
            },
            f,
            indent=4
        )
    return jsonify({
        "questions": questions
    })
@app.route(
    "/start-interview",
    methods=["POST"]
)
def start_interview_api():

    data = request.json

    phone = data["phone_number"]

    sid = start_interview(phone)

    return {
        "status": "success",
        "call_sid": sid
    }
from flask import request

@app.route("/recording-callback", methods=["POST"])
def recording_callback():

    recording_url = request.form.get("RecordingUrl")

    print("RECORDING URL:")
    print(recording_url)

    return "OK", 200
@app.route("/recording-complete", methods=["POST"])
def recording_complete():

    print("RECORDING COMPLETED")

    return """
<Response>
<Say>
Thank you for your answer.
Goodbye.
</Say>
</Response>
"""


# -------------------------
# Run Server
# -------------------------
if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )