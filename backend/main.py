from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
from PIL import Image, ImageOps
import tensorflow as tf
import io
import base64

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = "models/mnist_cnn_final.keras"
model = tf.keras.models.load_model(MODEL_PATH)
print("✅ Modelo carregado com sucesso!")

class CanvasData(BaseModel):
    image_base64: str

@app.get("/")
def root():
    return {"message": "API MNIST rodando!"}

@app.post("/predict")
def predict(file: UploadFile = File(...)):
    image_bytes = file.read()
    image = Image.open(io.BytesIO(image_bytes)).convert("L")
    image = ImageOps.invert(image)
    image = image.resize((28, 28))

    img_array = np.array(image).astype("float32") / 255.0
    img_array = np.expand_dims(img_array, axis=(0, -1))

    preds = model.predict(img_array, verbose=0)[0]
    pred_class = int(np.argmax(preds))
    probabilities = preds.tolist()

    return {"prediction": pred_class, "probabilities": probabilities}

@app.post("/predict_stream")
def predict_stream(data: CanvasData):
    image_data = base64.b64decode(data.image_base64.split(",")[1])
    image = Image.open(io.BytesIO(image_data)).convert("L")
    image = ImageOps.invert(image)
    image = image.resize((28, 28))

    img_array = np.array(image).astype("float32") / 255.0
    img_array = np.expand_dims(img_array, axis=(0, -1))

    preds = model.predict(img_array, verbose=0)[0]
    pred_class = int(np.argmax(preds))
    probabilities = preds.tolist()

    return {"prediction": pred_class, "probabilities": probabilities}