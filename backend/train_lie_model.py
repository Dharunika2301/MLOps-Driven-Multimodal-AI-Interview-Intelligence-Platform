import pandas as pd

from sklearn.ensemble import RandomForestClassifier

import joblib

# Load dataset
data = pd.read_csv(
    "lie_dataset.csv"
)

# Inputs
X = data[
    [
        "blink_count",
        "eye_contact",
        "stress"
    ]
]

# Output
y = data["deception"]

# Model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

# Train
model.fit(X, y)

# Save model
joblib.dump(
    model,
    "lie_model.pkl"
)

print(
    "Model Trained Successfully"
)