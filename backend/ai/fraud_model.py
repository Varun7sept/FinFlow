import pandas as pd
import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import LabelEncoder
import joblib
import sys
import json

# -------------------------------------------------
# 🧠 STEP 1: Load Training Data (Simulated for demo)
# -------------------------------------------------
data = pd.DataFrame({
    "amount": np.random.randint(100, 100000, 2000),
    "paymentMethod": np.random.choice(["upi", "credit_card", "debit_card", "net_banking"], 2000),
    "intervalMins": np.random.uniform(0, 60, 2000)
})

# Encode categorical features
le = LabelEncoder()
data["paymentMethod"] = le.fit_transform(data["paymentMethod"])

# Train Isolation Forest for anomaly detection
model = IsolationForest(n_estimators=100, contamination=0.1, random_state=42)
model.fit(data)

# Save encoders and model for later use
joblib.dump(le, "encoder.pkl")
joblib.dump(model, "fraud_model.pkl")


# -------------------------------------------------
# 🧠 STEP 2: Predict risk for new transaction input
# -------------------------------------------------
def predict_risk(amount, payment_method, interval):
    # Load trained model + encoder
    model = joblib.load("fraud_model.pkl")
    le = joblib.load("encoder.pkl")

    try:
        method_encoded = le.transform([payment_method])[0]
    except:
        method_encoded = 0

    X_new = np.array([[amount, method_encoded, interval]])
    prediction = model.predict(X_new)[0]  # -1 = anomaly, 1 = normal
    score = model.decision_function(X_new)[0]

    # Map to qualitative risk
    if prediction == -1 or score < -0.2:
        risk = "High"
    elif score < 0.1:
        risk = "Medium"
    else:
        risk = "Low"

    return {"riskLevel": risk, "score": float(score)}


# -------------------------------------------------
# 🧠 STEP 3: CLI Entry Point
# -------------------------------------------------
if __name__ == "__main__":
    # Read JSON input from Node.js
    input_data = json.loads(sys.argv[1])
    amount = input_data.get("amount", 0)
    payment_method = input_data.get("paymentMethod", "upi")
    interval = input_data.get("intervalMins", 5)

    result = predict_risk(amount, payment_method, interval)
    print(json.dumps(result))
