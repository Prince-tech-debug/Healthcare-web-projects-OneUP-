import React from 'react'

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white rounded-md shadow-[0_4px_20px_rgba(0,212,255,0.3)]">
    <div className="p-6 flex space-x-4">
      <div className="w-12 h-12 p-2 bg-cyan-100 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="text-lg text-[12px] font-semibold text-trust-navy mb-2">{title}</h3>
        <p className="text-muted-foreground text-[12px]">{description}</p>
      </div>
    </div>
  </div>
);


export default FeatureCard
