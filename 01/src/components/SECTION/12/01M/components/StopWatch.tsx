import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

export default function Stopwatch() {
  const [time, setTime] = useState(0); // ms
  const [isRunning, setIsRunning] = useState(false);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);

    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}.${milliseconds.toString().padStart(2, "0")}`;
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  }

  useEffect(() => {
    let timer: number;

    // `재생`: 재생 버튼을 클릭하면 타이머가 시작됩니다. (0.01초씩 증가)
    if (isRunning) {
      timer = setInterval(() => {
        setTime(time => time + 10);
      }, 10);
    }

    // `일시중지`: 일시 중지 버튼을 클릭하면 타이머가 중지됩니다.
    return () => {
      clearInterval(timer);
    }
  }, [isRunning]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="flex flex-col items-center justify-center space-y-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <div className="text-5xl font-mono font-semibold text-gray-800 dark:text-white">
          {formatTime(time)}
        </div>

        <div className="flex space-x-4">
          <button
            className={twMerge(
              `p-3 rounded-full transition-colors bg-green-500 hover:bg-green-600 text-white`,
              isRunning && 'bg-red-500 hover:bg-red-600'
            )}
            onClick={() => setIsRunning(isRunning => !isRunning)}
          >
            {!isRunning && <Play size={24} />}
            {isRunning && <Pause size={24} />}
          </button>

          <button
            className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 transition-colors"
            onClick={handleReset}
          >
            <RotateCcw size={24} />
          </button>
        </div>
      </div>
    </div >
  );
}
