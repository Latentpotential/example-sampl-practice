import { useState } from "react";


export default function ProgressBar() {

  const [progress, setProgress] = useState(0);

  return (
    <div className="pt-5">
      <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden shadow">
        <div
          className="h-5 bg-blue-500 text-white text-sm flex items-center justify-center transition-all duration-250"
          style={{ width: `${progress}%` }}
        >
          {progress}%
        </div>
      </div>
      <div className="mt-4 flex space-x-2">
        <button
          onClick={() => setProgress((prev) => Math.min(prev + 10, 100))}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
        >
          Increase
        </button>
        <button
          onClick={() => setProgress((prev) => Math.max(prev - 10, 0))}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Decrease
        </button>
      </div>
    </div>
  );
}
