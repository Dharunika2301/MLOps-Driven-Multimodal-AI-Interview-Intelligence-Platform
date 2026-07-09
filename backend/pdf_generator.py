from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet


def generate_pdf(results):

    pdf = SimpleDocTemplate(
        "candidate_report.pdf"
    )

    styles = getSampleStyleSheet()

    content = []

    content.append(
        Paragraph(
            "AI Interview Analysis Report",
            styles["Title"]
        )
    )

    content.append(Spacer(1, 20))

    for key, value in results.items():

        content.append(
            Paragraph(
                f"<b>{key}</b>: {value}",
                styles["BodyText"]
            )
        )

        content.append(Spacer(1, 10))

    pdf.build(content)

    print("PDF Generated Successfully")