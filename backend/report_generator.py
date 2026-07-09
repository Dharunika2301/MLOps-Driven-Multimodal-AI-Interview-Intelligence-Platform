from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import getSampleStyleSheet

# Sample values
candidate_name = "Dharunika"

eye_contact = 85
blink_count = 12
head_pose = "CENTER"
emotion = "Neutral"
communication_score = 90
final_score = 85.5

# Create PDF
pdf = SimpleDocTemplate("candidate_report.pdf")

styles = getSampleStyleSheet()

content = []

title = Paragraph(
    "AI Interview Assessment Report",
    styles["Title"]
)

content.append(title)
content.append(Spacer(1, 20))

content.append(
    Paragraph(
        f"<b>Candidate Name:</b> {candidate_name}",
        styles["Normal"]
    )
)

content.append(
    Paragraph(
        f"<b>Eye Contact:</b> {eye_contact}%",
        styles["Normal"]
    )
)

content.append(
    Paragraph(
        f"<b>Blink Count:</b> {blink_count}",
        styles["Normal"]
    )
)

content.append(
    Paragraph(
        f"<b>Head Pose:</b> {head_pose}",
        styles["Normal"]
    )
)

content.append(
    Paragraph(
        f"<b>Emotion:</b> {emotion}",
        styles["Normal"]
    )
)

content.append(
    Paragraph(
        f"<b>Communication Score:</b> {communication_score}/100",
        styles["Normal"]
    )
)

content.append(
    Paragraph(
        f"<b>Final Interview Score:</b> {final_score}/100",
        styles["Normal"]
    )
)

content.append(Spacer(1, 20))

# Feedback Section

if final_score >= 80:
    feedback = """
    Excellent performance.
    Candidate demonstrated good communication,
    confidence, and attention during the interview.
    """
elif final_score >= 60:
    feedback = """
    Good performance.
    Candidate can improve communication
    and eye contact.
    """
else:
    feedback = """
    Needs improvement.
    Candidate should practice interview skills
    and communication.
    """

content.append(
    Paragraph(
        "<b>AI Feedback</b>",
        styles["Heading2"]
    )
)

content.append(
    Paragraph(
        feedback,
        styles["Normal"]
    )
)

pdf.build(content)

print("PDF Report Generated Successfully!")
print("File: candidate_report.pdf")