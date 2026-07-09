import json
import os
from twilio.rest import Client

account_sid = os.getenv("TWILIO_ACCOUNT_SID")
auth_token = os.getenv("TWILIO_AUTH_TOKEN")

client = Client(
    account_sid,
    auth_token
)

def start_interview(phone):

    with open(
        "interview_questions.json",
        "r",
        encoding="utf-8"
    ) as f:
        data = json.load(f)

    questions = []

    for item in data["questions"]:

        item = item.strip()

        if (
            "Technical Questions" in item
            or "Project Questions" in item
            or "Behavioral Questions" in item
            or "Advanced Questions" in item
        ):
            continue

        item = item.replace("*", "")
        item = item.replace("**", "")

        if len(item) > 20:
            questions.append(item)

    questions = questions[:1]

    twiml = """
<Response>

<Say>
Hello.
This is the AI Interview Platform.
Your interview will begin now.
</Say>
"""

    for question in questions:

        question = question[:200]

        twiml += f"""
<Say>
{question}
</Say>

<Pause length="2"/>

<Record
timeout="5"
maxLength="30"
playBeep="true"
action="https://jiffy-recollect-sulfate.ngrok-free.dev/recording-complete"
method="POST"
recordingStatusCallback="https://jiffy-recollect-sulfate.ngrok-free.dev/recording-callback"
recordingStatusCallbackMethod="POST"
/>
"""

    twiml += """
<Say>
Thank you for attending.
Goodbye.
</Say>

</Response>
"""

    print(twiml)

    call = client.calls.create(
        twiml=twiml,
        to=phone,
        from_="+17315959168"
    )

    return call.sid