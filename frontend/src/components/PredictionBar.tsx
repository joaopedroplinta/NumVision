interface PredictionBarProps {
  predictions: number[];
}

export default function PredictionBar({ predictions }: PredictionBarProps) {
  const maxIndex = predictions.indexOf(Math.max(...predictions));

  return (
    <div className="w-64 bg-gray-800/80 p-5 rounded-2xl shadow-lg backdrop-blur-md">
      <h2 className="text-lg font-semibold mb-3 text-gray-200">Previsão</h2>
      <div className="flex flex-col gap-2">
        {predictions.map((value, i) => (
          <div
            key={i}
            className={`flex items-center gap-2 ${
              i === maxIndex ? "text-blue-400 font-semibold" : "text-gray-400"
            }`}
          >
            <span className="w-4 text-right font-mono">{i}</span>
            <div className="flex-1 bg-gray-700 h-3 rounded overflow-hidden">
              <div
                className={`h-3 transition-all duration-300 ${
                  i === maxIndex ? "bg-blue-500" : "bg-blue-800/50"
                }`}
                style={{ width: `${(value * 100).toFixed(2)}%` }}
              ></div>
            </div>
            <span className="w-12 text-right text-sm">
              {(value * 100).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}