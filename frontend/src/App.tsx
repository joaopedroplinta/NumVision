import { useState } from "react";
import Canvas from "./components/Canvas";
import PredictionBar from "./components/PredictionBar";

export default function App() {
  const [predictions, setPredictions] = useState<number[]>(new Array(10).fill(0));

  const handlePredict = async (imageBase64: string) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/predict_stream", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image_base64: imageBase64 }),
      });
      const data = await res.json();

      if (data.probabilities) {
        setPredictions(data.probabilities);
      } else if (typeof data.prediction === "number") {
        const arr = new Array(10).fill(0);
        arr[data.prediction] = 1;
        setPredictions(arr);
      }
    } catch (error) {
      console.error("Erro ao prever:", error);
    }
  };

  const handleClear = () => {
    setPredictions(new Array(10).fill(0));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="flex flex-col items-center gap-8 p-8 bg-gray-900/60 rounded-2xl shadow-2xl backdrop-blur-lg">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2 tracking-tight text-blue-400 drop-shadow">
            NumVision
          </h1>
          <p className="text-gray-400 text-sm">
            Desenhe um número (0–9) e veja como a rede neural tenta adivinhar.
          </p>
        </div>

        <div className="flex gap-8 items-start flex-wrap justify-center">
          <Canvas onPredict={handlePredict} onClear={handleClear} />
          <PredictionBar predictions={predictions} />
        </div>
      </div>
    </div>
  );
}