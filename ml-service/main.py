from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import numpy as np
import os


# ==================================================
# FastAPI Application
# ==================================================

app = FastAPI(
    title="House Price Prediction API",
    description="API for predicting house prices using a trained ML model",
    version="1.0.0"
)


# ==================================================
# CORS
# ==================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==================================================
# Load ML Model
# ==================================================

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "model",
    "house_price_model.pkl"
)

with open(MODEL_PATH, "rb") as file:
    model = pickle.load(file)


# ==================================================
# Input Data
# ==================================================

class HouseInput(BaseModel):

    avg_area_income: float
    avg_area_house_age: float
    avg_area_number_of_rooms: float
    avg_area_number_of_bedrooms: float
    area_population: float


# ==================================================
# Home Route
# ==================================================

@app.get("/")
def home():

    return {
        "message": "House Price Prediction API is running"
    }


# ==================================================
# Prediction Route
# ==================================================

@app.post("/predict")
def predict(data: HouseInput):

    input_data = np.array([
        [
            data.avg_area_income,
            data.avg_area_house_age,
            data.avg_area_number_of_rooms,
            data.avg_area_number_of_bedrooms,
            data.area_population
        ]
    ])

    prediction = model.predict(input_data)

    predicted_price = float(prediction[0])

    return {
        "predicted_price": predicted_price
    }