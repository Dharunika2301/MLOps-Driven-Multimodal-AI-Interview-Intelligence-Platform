import joblib

model = joblib.load(
    "lie_model.pkl"
)

result = model.predict(
    [[25, 55, 1]]
)

print("Prediction:", result)