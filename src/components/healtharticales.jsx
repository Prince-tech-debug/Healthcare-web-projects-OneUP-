import React from 'react';

const FAMOUS_ARTICLES_DATA = [
  { 
    id: 1, 
    title: "The Harvard Study of Adult Development: Longevity’s True Predictor", 
    summary: "A nearly 80-year study finding that the single most important factor predicting a long, healthy, and happy life is the quality of one's relationships—not wealth, IQ, or fame. Loneliness is a risk factor as powerful as smoking.",
    sourceUrl: "https://www.robertwaldinger.com/harvard-study"
  },
  { 
    id: 2, 
    title: "The Seven Countries Study: Diet, Cholesterol, and Heart Disease", 
    summary: "The landmark study that established the clear link between high consumption of saturated fat, elevated serum cholesterol, and increased risk of Coronary Heart Disease (CHD). It strongly popularized the Mediterranean Diet.",
    sourceUrl: "https://www.sevencountriesstudy.com/"
  },
  { 
    id: 3, 
    title: "Surgeon General’s Report (1964): Smoking and Health", 
    summary: "The seminal U.S. report that officially declared cigarette smoking a direct cause of lung cancer and chronic bronchitis. This led directly to mandatory health warning labels and decades of global anti-smoking campaigns.",
    sourceUrl: "https://www.atsjournals.org/doi/10.1513/AnnalsATS.201311-417PS"
  },
  { 
    id: 4, 
    title: "The Framingham Heart Study: Identifying Major Risk Factors", 
    summary: "Launched in 1948, this long-running study defined the key modifiable risk factors for heart disease that form the basis of modern cardiac risk assessment: high blood pressure, high cholesterol, smoking, obesity, and inactivity.",
    sourceUrl: "https://www.framinghamheartstudy.org/"
  },
  { 
    id: 5, 
    title: "The Dose-Response Relationship for Physical Activity", 
    summary: "This topic covers the public health consensus that health benefits increase with the amount of activity. It provides the basis for the global guideline of 150 minutes of moderate aerobic activity and two days of strength training per week.",
    sourceUrl: "https://www.heart.org/en/healthy-living/fitness/fitness-basics/aha-recs-for-physical-activity-in-adults"
  },
  { 
    id: 6, 
    title: "The Blue Zones Research: Lifestyle and Longevity", 
    summary: "Research identifying five global regions where people live demonstrably longer, healthier lives. Findings suggest longevity is driven by shared lifestyle habits, including having a sense of purpose and maintaining strong social ties, not just genetics.",
    sourceUrl: "https://www.bluezones.com/"
  },
  { 
    id: 7, 
    title: "The Health Benefits of the Mind-Body Connection", 
    summary: "Clinical research exploring the physiological effects of mindfulness and stress reduction. It shows practices like meditation reduce cortisol, improve immune function, and cause beneficial structural changes in brain regions governing emotion.",
    sourceUrl: "https://www.helpguide.org/mental-health/stress/benefits-of-mindfulness"
  },
  { 
    id: 8, 
    title: "The Global Burden of Disease (GBD) Study", 
    summary: "The most comprehensive global assessment of mortality and disability, consistently showing that non-communicable diseases (CVD, cancer, diabetes) are the leading causes of disability. The data dictates global health spending and policy priorities.",
    sourceUrl: "https://www.healthdata.org/research-analysis/gbd"
  },
  { 
    id: 9, 
    title: "The Case for Universal Masking (During Pandemics)", 
    summary: "Epidemiological literature demonstrating that widespread use of face masks in community settings significantly reduces the spread of respiratory droplets, acting as a crucial, low-cost element of infectious disease control.",
    sourceUrl: "https://www.cdc.gov/respiratory-viruses/prevention/masks.html"
  },
  { 
    id: 10, 
    title: "Dietary Guidelines and Sugar Consumption", 
    summary: "Studies linking high intake of free sugars (especially in beverages) to obesity, Type 2 diabetes, and CVD. This finding led to WHO recommendations to limit daily sugar intake to under 10% of total energy and prompted global sugar taxes.",
    sourceUrl: "https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children"
  },
];

function FamousArticlesList() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 bg-gray-50 min-h-screen">
      
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
          Influential Health Articles
        </h1>
        <p className="text-lg text-gray-600">
          Summaries of seminal studies that shaped modern health and wellness advice.
        </p>
      </header>

      <section className="space-y-6">
        {FAMOUS_ARTICLES_DATA.map(article => (
          
          <article 
            key={article.id} 
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-200"
          >
            
            <div className="flex items-start mb-3">
              <span className="text-2xl font-bold text-cyan-500 mr-4 mt-1">{article.id}.</span>
              <h2 className="text-xl font-semibold text-gray-900 leading-snug">
                {article.title}
              </h2>
            </div>
            
            <p className="text-gray-700 ml-9 md:ml-10 leading-relaxed border-l-2 border-gray-100 pl-4 py-1">
              {article.summary}
            </p>
            
            <div className="mt-4 ml-10">
              <a 
                href={article.sourceUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm font-medium text-cyan-600 hover:text-cyan-800 transition duration-150"
              >
                View Full Source →
              </a>
            </div>
            
          </article>
        ))}
      </section>
      
    </div>
  );
}

export default FamousArticlesList;