def generate_questions(text):

    text = text.lower()

    questions = []

    if "react" in text:
        questions.extend([
            "Explain React Hooks.",
            "What is Virtual DOM?",
            "Difference between State and Props?"
        ])

    if "node" in text:
        questions.extend([
            "Explain Event Loop.",
            "What is JWT?",
            "How does Express.js work?"
        ])

    if "mongodb" in text:
        questions.extend([
            "Difference between SQL and MongoDB?",
            "Explain Aggregation Pipeline."
        ])

    if "python" in text:
        questions.extend([
            "What are decorators?",
            "Difference between list and tuple?"
        ])

    if "machine learning" in text:
        questions.extend([
            "What is Overfitting?",
            "Explain Cross Validation.",
            "Difference between supervised and unsupervised learning?"
        ])

    if len(questions) == 0:
        questions = [
            "Tell me about yourself.",
            "Why should we hire you?",
            "Describe your strengths."
        ]

    return questions