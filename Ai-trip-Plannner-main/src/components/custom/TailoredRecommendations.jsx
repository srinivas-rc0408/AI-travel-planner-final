import React from 'react';

function TailoredRecommendations({ trip }) {
  return (
    <div className="relative overflow-hidden rounded-2xl group shadow-lg bg-navyBlue h-full min-h-[300px]">
      <img
        src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800&auto=format&fit=crop"
        alt="Taj Mahal, Agra"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-110 opacity-70 group-hover:opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navyBlue via-navyBlue/40 to-transparent" />
      
      <div className="absolute top-4 right-4 flex gap-2">
        <span className="bg-coral text-white text-xs font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-md bg-opacity-90">
          98% Match
        </span>
      </div>

      <div className="absolute bottom-6 left-6 right-6">
         <h4 className="font-heading font-bold text-gold text-sm tracking-wider uppercase mb-1">
            {trip ? `Because you planned: ${trip?.userSelection?.location?.split(',')[0]}` : 'AI Curated'}
         </h4>
         <h3 className="font-heading font-bold text-white text-2xl mb-2">
            {trip ? `${trip?.userSelection?.vibe || 'Luxury'} Heritage Escape` : 'Golden Triangle Heritage'}
         </h3>
         <div className="flex gap-4 items-center">
            <div className="flex flex-col">
              <span className="text-gray-300 text-xs">Est. Cost</span>
              <span className="text-white font-semibold flex items-center">
                 {trip?.userSelection?.budget === 'Cheap' ? '₹12,000' : trip?.userSelection?.budget === 'Moderate' ? '₹35,000' : '₹85,000'}
              </span>
            </div>
            <div className="h-8 w-px bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-gray-300 text-xs">AI Confidence</span>
              <span className="text-deepTeal font-semibold bg-white/10 px-2 rounded backdrop-blur-sm">High</span>
            </div>
         </div>
      </div>
    </div>
  );
}

export default TailoredRecommendations;
