import { useRef, useEffect } from "react";

interface CanvasProps {
  onPredict: (imageBase64: string) => void;
  onClear: () => void;
}

export default function Canvas({ onPredict, onClear }: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const throttleRef = useRef<boolean>(false);
  
  const lastPositionRef = useRef<{ x: number; y: number } | null>(null);

  const triggerPredict = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const imageBase64 = canvas.toDataURL("image/png");
    onPredict(imageBase64);
  };

  const getCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const coords = getCoords(e);
    if (!coords) return;
    lastPositionRef.current = coords;
  };

  const stopDrawing = () => {
    lastPositionRef.current = null;
    triggerPredict(); 
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (e.buttons !== 1 || !lastPositionRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const coords = getCoords(e);
    if (!coords) return;

    ctx.strokeStyle = "black";
    ctx.lineWidth = 20;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.moveTo(lastPositionRef.current.x, lastPositionRef.current.y);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();

    lastPositionRef.current = coords;
    
    if (throttleRef.current) {
      return;
    }

    throttleRef.current = true;
    triggerPredict();

    setTimeout(() => {
      throttleRef.current = false;
    }, 300);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    onClear();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center">
      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        onMouseDown={startDrawing}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onMouseMove={draw}
        className="border border-gray-600 rounded-xl bg-white shadow-lg transition-transform hover:scale-[1.02]"
        style={{
          cursor:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='white' stroke='%233b82f6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z'></path></svg>\") 0 24, auto",
        }}
      />
      <button
        onClick={clearCanvas}
        className="mt-4 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-95 transition text-white font-medium shadow"
      >
        Resetar
      </button>
    </div>
  );
}