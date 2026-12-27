# 🌱 Crop Prediction System

A machine-learning project that recommends the **most suitable crop** for a field based on soil nutrients and weather conditions, helping farmers make data-driven decisions.

## ✨ Features

- Predicts suitable crops such as rice, maize, wheat, cotton, banana, chickpea, kidney beans, mango, grapes and coffee.
- Trains and **compares two models** — Random Forest and Decision Tree — and automatically uses the more accurate one.
- Prints model accuracy and a full classification report.
- Interactive mode: enter your own soil/weather values and get a recommendation.

## 📊 Input Features

| Feature | Meaning | Example |
|---|---|---|
| N | Nitrogen content in soil | 90 |
| P | Phosphorus content in soil | 42 |
| K | Potassium content in soil | 43 |
| temperature | Temperature in °C | 20.8 |
| humidity | Relative humidity in % | 82 |
| ph | Soil pH value | 6.5 |
| rainfall | Rainfall in mm | 202 |

## ⚙️ How It Works

1. A realistic sample agricultural dataset is generated from typical growing conditions for each crop.
2. The data is split into training (80%) and testing (20%) sets.
3. Random Forest and Decision Tree models are trained with scikit-learn.
4. Their accuracies are compared; the best model is selected.
5. The selected model predicts the crop for new soil/weather values.

## 🛠️ Tech Stack

- **Language:** Python
- **Libraries:** scikit-learn, pandas, NumPy

## ▶️ How to Run

```bash
pip install -r requirements.txt
python crop_prediction.py
```

## 💡 Example

**Input:**

```
N=90, P=42, K=43, temperature=20.8°C, humidity=82%, pH=6.5, rainfall=202mm
```

**Output:**

```
Random Forest   accuracy: 9x.xx%
Decision Tree   accuracy: 9x.xx%
Best model: Random Forest
Recommended crop: rice
```

## 📁 Project Structure

```
crop-prediction-system/
├── crop_prediction.py   # Dataset, training, comparison, prediction
├── requirements.txt
└── README.md
```

## 🚀 Future Scope

- Train on a real agricultural dataset
- Add more crops and regional data
- Build a web interface for farmers
- Fertiliser recommendation along with crop prediction

## 👩‍💻 Author

**Shreya Mohanty** — B.Tech CSE (AI & ML) Student
