# backend/model/predict.py
import sys
import json

def predict(data):
    # Simulate prediction: just return a dummy prediction
    ticker = data.get('ticker')
    amount = data.get('amount')
    duration = data.get('duration')

    prediction = amount * 1.05  # 5% growth mock
    confidence = 0.85

    return {
        "ticker": ticker,
        "predictedValue": round(prediction, 2),
        "confidence": confidence,
        "insight": f"Mock prediction: {ticker} is expected to grow 5% over {duration} days."
    }

if __name__ == "__main__":
    # Receive JSON string as argument
    arg = sys.argv[1]
    data = json.loads(arg)

    result = predict(data)
    print(json.dumps(result))
