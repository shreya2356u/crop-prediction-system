# Crop Prediction System

This is a small machine learning project I made to predict which crop will be suitable for a farm. The prediction is based on soil values and weather values.

## Input values

- N - nitrogen in soil
- P - phosphorus in soil
- K - potassium in soil
- temperature (in degree celsius)
- humidity (in %)
- ph of soil
- rainfall (in mm)

## What I did

First I made sample data for crops like rice, maize, wheat, cotton, banana, chickpea, mango, grapes and coffee. Then I trained two models, Random Forest and Decision Tree, and compared their accuracy. The model with better accuracy is used for final prediction.

After training, the program also gives option to enter our own values and it will tell the recommended crop.

## How to run

```
pip install -r requirements.txt
python crop_prediction.py
```

## Example

Input:
```
N=90, P=42, K=43, temperature=20.8, humidity=82, ph=6.5, rainfall=202
```

Output:
```
Random Forest accuracy: 9x.xx%
Decision Tree accuracy: 9x.xx%
Best model: Random Forest
Recommended crop: rice
```

## Files

- `crop_prediction.py` - main code
- `requirements.txt` - libraries needed

Libraries used are scikit-learn, pandas and numpy.

In future I want to use real dataset and also make a simple website for this so farmers can use it easily.

Made by Shreya Mohanty

## Web demo

I also made a simple website for this project so anyone can try it without running Python. Enter N, P, K, temperature, humidity, ph and rainfall, and it will recommend a crop. The website logic is similar to my Python project.

Live demo: https://shreya2356u.github.io/crop-prediction-system/

Web files are `index.html`, `style.css` and `script.js`. Python model file is `crop_prediction.py`.
