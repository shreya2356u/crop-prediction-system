"""
Crop Prediction System
======================
Recommends the most suitable crop using soil nutrients (N, P, K)
and weather parameters (temperature, humidity, pH, rainfall).

Models compared: Random Forest and Decision Tree (scikit-learn).
The better model on the test set is used for prediction.

Author: Shreya Mohanty
"""

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

# Typical growing conditions for each crop:
# (N, P, K, temperature C, humidity %, pH, rainfall mm) - mean values
CROP_PROFILES = {
    "rice":      (80, 45, 40, 24, 82, 6.5, 220),
    "maize":     (78, 48, 20, 22, 65, 6.2, 85),
    "wheat":     (70, 40, 25, 18, 55, 6.8, 60),
    "cotton":    (120, 45, 20, 28, 60, 7.0, 80),
    "banana":    (100, 80, 50, 27, 80, 6.0, 110),
    "chickpea":  (40, 65, 80, 19, 25, 7.3, 80),
    "kidneybeans": (20, 65, 20, 20, 22, 5.8, 105),
    "mango":     (20, 25, 30, 31, 50, 5.8, 95),
    "grapes":    (25, 130, 200, 24, 82, 6.0, 65),
    "coffee":    (100, 25, 30, 25, 60, 6.7, 160),
}
FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]


def generate_dataset(samples_per_crop=150, seed=42):
    """Generate a realistic sample agricultural dataset."""
    rng = np.random.default_rng(seed)
    rows = []
    spread = np.array([12, 10, 12, 3, 8, 0.4, 25])  # variation per feature
    for crop, means in CROP_PROFILES.items():
        data = rng.normal(loc=np.array(means, dtype=float), scale=spread,
                          size=(samples_per_crop, len(FEATURES)))
        data = np.clip(data, a_min=[0, 0, 0, 5, 10, 3.5, 10],
                       a_max=[200, 200, 250, 45, 100, 9.5, 350])
        frame = pd.DataFrame(data, columns=FEATURES)
        frame["label"] = crop
        rows.append(frame)
    return pd.concat(rows, ignore_index=True).sample(frac=1, random_state=seed)


def train_models(df):
    """Train Random Forest and Decision Tree, compare accuracy."""
    X, y = df[FEATURES], df["label"]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y)
    models = {
        "Random Forest": RandomForestClassifier(n_estimators=200, random_state=42),
        "Decision Tree": DecisionTreeClassifier(random_state=42),
    }
    results = {}
    for name, model in models.items():
        model.fit(X_train, y_train)
        accuracy = accuracy_score(y_test, model.predict(X_test))
        results[name] = (model, accuracy)
        print(f"{name:<15} accuracy: {accuracy * 100:.2f}%")
    best_name = max(results, key=lambda n: results[n][1])
    print(f"\nBest model: {best_name}")
    print("\nClassification report (best model):")
    print(classification_report(y_test, results[best_name][0].predict(X_test)))
    return results[best_name][0]


def predict_crop(model, N, P, K, temperature, humidity, ph, rainfall):
    """Predict the suitable crop for the given soil/weather values."""
    sample = pd.DataFrame([[N, P, K, temperature, humidity, ph, rainfall]],
                          columns=FEATURES)
    return model.predict(sample)[0]


def main():
    print("=" * 55)
    print("        CROP PREDICTION SYSTEM")
    print("=" * 55)
    df = generate_dataset()
    print(f"Dataset: {len(df)} samples, {df['label'].nunique()} crops\n")
    model = train_models(df)

    # Example prediction
    example = dict(N=90, P=42, K=43, temperature=20.8,
                   humidity=82, ph=6.5, rainfall=202)
    print("Example input:", example)
    print("Recommended crop:", predict_crop(model, **example))

    # Interactive prediction
    choice = input("\nEnter your own values? (y/n): ").strip().lower()
    if choice == "y":
        values = {}
        prompts = {"N": "Nitrogen (N): ", "P": "Phosphorus (P): ",
                   "K": "Potassium (K): ", "temperature": "Temperature (C): ",
                   "humidity": "Humidity (%): ", "ph": "Soil pH: ",
                   "rainfall": "Rainfall (mm): "}
        for key, prompt in prompts.items():
            values[key] = float(input(prompt))
        crop = predict_crop(model, **values)
        print(f"\nRecommended crop for your field: {crop}")


if __name__ == "__main__":
    main()
