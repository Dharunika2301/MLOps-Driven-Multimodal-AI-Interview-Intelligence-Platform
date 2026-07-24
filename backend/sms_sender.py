# sms_sender.py

import os

from twilio.rest import Client

account_sid = os.getenv("TWILIO_ACCOUNT_SID")
auth_token = os.getenv("TWILIO_AUTH_TOKEN")

TWILIO_NUMBER = "+17315959168"

client = Client(
    account_sid,
    auth_token
)

def send_interview_result(
    candidate_name,
    final_score,
    recommendation,
    phone_number
):
    body = f"""
AI Interview Result

Candidate: {candidate_name}

Score: {final_score}%

Recommendation:
{recommendation}
"""

    message = client.messages.create(
        body=body,
        from_=TWILIO_NUMBER,
        to=phone_number
    )

    return message.sid