import React from 'react';

const FITNESS_DATA = [
  { 
    id: 1, 
    title: "Full Body Beginner Routine", 
    summary: "A 3-day per week program focusing on foundational compound movements and form.", 
    type: "Program", 
    icon: "🗓️",
    link: "https://www.bodybuilding.com/content/a-beginners-guide-to-full-body-workouts.html" 
  },
  { 
    id: 2, 
    title: "No-Equipment Home HIIT", 
    summary: "Short, intense routines for cardio and fat loss that require zero gym equipment.", 
    type: "Workout", 
    icon: "🔥",
    link: "https://www.self.com/gallery/bodyweight-hiit-workout"
  },
  { 
    id: 3, 
    title: "5-Day Muscle Building Split", 
    summary: "An intermediate Push/Pull/Legs schedule tailored for maximizing hypertrophy.", 
    type: "Program", 
    icon: "💪",
    link: "https://www.muscleandstrength.com/workouts/5-day-push-pull-legs-split"
  },
  { 
    id: 4, 
    title: "Squat & Deadlift Form Check Guide", 
    summary: "Detailed guides on common form mistakes and corrections for key lifts.", 
    type: "Guide", 
    icon: "⚙️",
    link: "https://www.t-nation.com/training/the-deadlift-and-squat-checklist/"
  },
  { 
    id: 5, 
    title: "The Power of Progressive Overload", 
    summary: "Educational article explaining how to continually challenge muscles for maximum growth.", 
    type: "Education", 
    icon: "🧠",
    link: "https://legionathletics.com/progressive-overload/"
  },
  { 
    id: 6, 
    title: "Recovery and Mobility Essentials", 
    summary: "Tips on dynamic warm-ups, foam rolling, and the importance of post-workout sleep.", 
    type: "Tips", 
    icon: "🧘",
    link: "https://www.acefitness.org/education-and-resources/lifestyle/blog/5916/the-importance-of-recovery-and-rest/"
  },
];

function GymFitnessHub() {
  return (
    <div className="max-w-5xl mx-auto p-4 md:p-10 bg-gray-50 min-h-screen">
      
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-cyan-700 mb-2">
          Your Fitness Hub 🚀
        </h1>
        <p className="text-xl text-gray-600">
          Find your next workout, perfect your form, or read educational guides.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FITNESS_DATA.map(item => (
          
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
              rel="noopener noreferrer" 
              className="text-center w-full mt-4 bg-cyan-600 text-white py-2 rounded-lg font-medium hover:bg-cyan-700 transition duration-150 shadow-md cursor-pointer"
            >
              Start {item.type} →
            </a>
          </div>
        ))}
      </section>
      
    </div>
  );
}

export default GymFitnessHub;