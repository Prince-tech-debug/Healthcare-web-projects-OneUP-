import React from 'react';

const DIET_DATA = [
  { 
    id: 1, 
    title: "7-Day High-Protein Meal Plan", 
    summary: "A structured plan focusing on muscle recovery and satiety without excessive carbohydrates.", 
    type: "Meal Plan", 
    icon: "🍳",
    link: "https://www.eatingwell.com/article/7906927/7-day-high-protein-meal-plan/" 
  },
  { 
    id: 2, 
    title: "Guide to Anti-Inflammatory Eating", 
    summary: "Learn which foods fight chronic inflammation and boost overall well-being and health.", 
    type: "Guide", 
    icon: "🥦",
    link: "https://www.healthline.com/nutrition/anti-inflammatory-diet-101"
  },
  { 
    id: 3, 
    title: "Mastering Calorie Counting (Macros)", 
    summary: "A simple guide on tracking calories and optimizing macronutrient ratios (protein, fat, carbs).", 
    type: "Education", 
    icon: "⚖️",
    link: "https://www.mayoclinic.org/healthy-lifestyle/weight-loss/in-depth/counting-calories/art-20044230"
  },
  { 
    id: 4, 
    title: "Quick & Healthy Breakfast Ideas", 
    summary: "15 recipes for easy, nutrient-dense breakfasts ready in under 10 minutes.", 
    type: "Recipes", 
    icon: "🥞",
    link: "https://www.bbcgoodfood.com/recipes/collection/quick-healthy-breakfasts"
  },
  { 
    id: 5, 
    title: "The Ultimate Hydration Checklist", 
    summary: "Tips on balancing electrolytes and optimizing water intake throughout the day for better energy.", 
    type: "Tips", 
    icon: "💧",
    link: "https://www.cdc.gov/healthywater/drinking/nutrition/index.html"
  },
  { 
    id: 6, 
    title: "Keto Diet: Beginner's Basics", 
    summary: "Introduction to ketogenic diet principles, allowed foods, and common beginner pitfalls.", 
    type: "Diet Guide", 
    icon: "🥑",
    link: "https://www.dietdoctor.com/low-carb/keto/guide"
  },
];

function DietNutritionHub() {
  return (
    <div className="max-w-5xl mx-auto p-4 md:p-10 bg-gray-50 min-h-screen">
      
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-cyan-700 mb-2">
          Diet & Nutrition Plans 🥗
        </h1>
        <p className="text-xl text-gray-600">
          Find macro guides, meal plans, and science-backed nutrition advice.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DIET_DATA.map(item => (
          
          <div 
            key={item.id} 
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.01] transition duration-300 border border-gray-200 flex flex-col justify-between transform"
          >
            <div className="flex-grow">
              
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-2">{item.icon}</span>
                <span className="text-sm font-semibold uppercase text-cyan-600 bg-cyan-50 px-2 py-1 rounded-full">
                  {item.type}
                </span>
              </div>
              
              <h2 className="text-xl font-bold text-gray-900 mb-3 leading-snug">
                {item.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4">
                {item.summary}
              </p>
            </div>
            
            <a 
              href={item.link} 
              target="_blank" 
              
              className="text-center w-full mt-4 bg-cyan-600 text-white py-2 rounded-lg font-medium hover:bg-cyan-700 transition duration-150 shadow-md cursor-pointer"
            >
              Explore {item.type} →
            </a>
          </div>
        ))}
      </section>
      
    </div>
  );
}

export default DietNutritionHub;