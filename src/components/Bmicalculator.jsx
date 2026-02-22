import React from 'react';


const BmiCalculator = () => {
  const [height, setHeight] = React.useState('');
  const [weight, setWeight] = React.useState('');
  const [bmi, setBmi] = React.useState(null);
  const [bmiCategory, setBmiCategory] = React.useState('');
  const [categoryColor, setCategoryColor] = React.useState('');

  const calculateBmi = () => {
 
    if (!height || !weight || height <= 0 || weight <= 0) {
      alert("Please enter a valid height and weight.");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);


    if (bmiValue < 18.5) {
      setBmiCategory("Underweight");
      setCategoryColor("text-yellow-500");
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      setBmiCategory("Normal weight");
      setCategoryColor("text-green-500");
    } else if (bmiValue >= 25 && bmiValue < 30) {
      setBmiCategory("Overweight");
      setCategoryColor("text-orange-500");
    } else {
      setBmiCategory("Obesity");
      setCategoryColor("text-red-500");
    }
  };

  return (
    <div className="min-h-screen bg-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden">
        
    
        <div className="bg-cyan-300 p-6">
          <h1 className="text-2xl font-bold text-white text-center">BMI Calculator</h1>
          <p className="text-sm text-cyan-800 text-center mt-1">Check your Body Mass Index</p>
        </div>

       
        <div className="p-8 space-y-6">
          <div className="flex flex-col">
            <label htmlFor="weight" className="mb-2 font-semibold text-gray-700">Weight (in kg)</label>
            <input
              type="number"
              id="weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g., 70"
              className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-cyan-300 transition"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="height" className="mb-2 font-semibold text-gray-700">Height (in cm)</label>
            <input
              type="number"
              id="height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="e.g., 175"
              className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-cyan-300 transition"
            />
          </div>

          <button
            onClick={calculateBmi}
            className="w-full bg-cyan-500 text-white font-bold py-3 rounded-lg hover:bg-cyan-600 transition-all duration-300 shadow-md"
          >
            Calculate BMI
          </button>
        </div>

      
        {bmi && (
          <div className="bg-gray-50 p-6 border-t border-gray-200 text-center">
            <h2 className="text-lg font-semibold text-gray-800">Your Result</h2>
            <p className="text-4xl font-bold text-cyan-600 my-2">{bmi}</p>
            <p className={`text-xl font-semibold ${categoryColor}`}>{bmiCategory}</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default BmiCalculator;