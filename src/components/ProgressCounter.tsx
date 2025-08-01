'use client';

import { useState, useEffect } from 'react';

export default function ProgressCounter() {
  const [totalAmount, setTotalAmount] = useState<number>(100);
  const [stepSize, setStepSize] = useState<number>(1);
  const [currentValue, setCurrentValue] = useState<number>(0);
  const [percentage, setPercentage] = useState<number>(0);

  // Calculate percentage whenever currentValue or totalAmount changes
  useEffect(() => {
    const newPercentage = totalAmount > 0 ? Math.min((currentValue / totalAmount) * 100, 100) : 0;
    setPercentage(Math.max(newPercentage, 0));
  }, [currentValue, totalAmount]);

  const increment = () => {
    setCurrentValue(prev => Math.min(prev + stepSize, totalAmount));
  };

  const decrement = () => {
    setCurrentValue(prev => Math.max(prev - stepSize, 0));
  };

  const resetProgress = () => {
    setCurrentValue(0);
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Progress Counter
      </h1>
      
      {/* Input Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="space-y-2">
          <label htmlFor="totalAmount" className="block text-sm font-medium text-gray-700">
            Total Amount
          </label>
          <input
            id="totalAmount"
            type="number"
            min="1"
            value={totalAmount}
            onChange={(e) => {
              const value = Math.max(1, Number(e.target.value));
              setTotalAmount(value);
              // Reset current value if it exceeds new total
              if (currentValue > value) {
                setCurrentValue(value);
              }
            }}
            className=" w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="space-y-2">
          <label htmlFor="stepSize" className="block text-sm font-medium text-gray-700">
            Step Size
          </label>
          <input
            id="stepSize"
            type="number"
            min="1"
            max={totalAmount}
            value={stepSize}
            onChange={(e) => setStepSize(Math.max(1, Math.min(Number(e.target.value), totalAmount)))}
            className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Progress Display */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-medium text-gray-700">
            {currentValue} / {totalAmount}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-300 ease-out flex items-center justify-center"
            style={{ width: `${percentage}%` }}
          >
            {percentage > 15 && (
              <span className="text-white text-xs font-semibold">
                {percentage.toFixed(1)}%
              </span>
            )}
          </div>
        </div>
        
        {/* Percentage Display */}
        <div className="text-center mt-4">
          <span className="text-4xl font-bold text-gray-800">
            {percentage.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button
          onClick={decrement}
          disabled={currentValue <= 0}
          className="w-16 h-16 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-3xl font-bold rounded-full transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
          aria-label="Decrease progress"
        >
          −
        </button>
        
        <div className="flex flex-col items-center mx-4">
          <span className="text-lg font-semibold text-gray-700 mb-2">
            Current: {currentValue}
          </span>
          <button
            onClick={resetProgress}
            className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white text-sm font-medium rounded-md transition-colors duration-200"
          >
            Reset
          </button>
        </div>
        
        <button
          onClick={increment}
          disabled={currentValue >= totalAmount}
          className="w-16 h-16 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-3xl font-bold rounded-full transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
          aria-label="Increase progress"
        >
          +
        </button>
      </div>

      {/* Progress Status */}
      <div className="mt-6 text-center">
        <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
          percentage === 100 
            ? 'bg-green-100 text-green-800' 
            : percentage === 0 
            ? 'bg-gray-100 text-gray-800'
            : 'bg-blue-100 text-blue-800'
        }`}>
          {percentage === 100 ? '🎉 Complete!' : percentage === 0 ? 'Ready to start' : '⚡ In Progress'}
        </span>
      </div>
    </div>
  );
}
