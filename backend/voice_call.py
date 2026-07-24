import os
import json
from dotenv import load_dotenv
from twilio.rest import Client

load_dotenv()

account_sid = os.getenv("TWILIO_ACCOUNT_SID")
auth_token = os.getenv("TWILIO_AUTH_TOKEN")

print("SID:", account_sid)
print("TOKEN:", auth_token)

client = Client(account_sid, auth_token)
def make_call(phone_number):

    with open(
        "interview_questions.json",
        "r",
        encoding="utf-8"
    ) as f:

        data = json.load(f)

    questions = data["questions"]

    twiml = """
<Response>

<Say voice="alice">
Hello.
This is the AI Interview Intelligence Platform.
Welcome to your automated interview.
</Say>
"""

    for question in questions[:3]:

        question = question.replace(
            '"',
            ""
        )

        twiml += f"""
<Pause length="1"/>

<Say voice="alice">
{question}
</Say>

<Record
    timeout="5"
    maxLength="60"
    playBeep="true"
    trim="trim-silence"
/>
"""

    twiml += """
<Say voice="alice">
Thank you for attending the interview.
Goodbye.
</Say>

</Response>
"""

    call = client.calls.create(
        twiml=twiml,
        to=phone_number,
        from_="+17315959168"
    )

    print(
        "Call SID:",
        call.sid
    )

    return call.sid


if __name__ == "__main__":

    make_call(
        "+919788750085"
    )