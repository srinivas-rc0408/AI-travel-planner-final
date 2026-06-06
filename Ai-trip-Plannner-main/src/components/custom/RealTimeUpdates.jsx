import React from 'react';

function RealTimeUpdates({ trip }) {
  return (
    <div className="bg-navyBlue rounded-2xl shadow-lg p-6 h-full min-h-[300px] flex flex-col relative overflow-hidden">
      {/* Dynamic Map/Node Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
         <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
               <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
               </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Animated Flight Path */}
            <path className="animate-[dash_6s_linear_infinite]" d="M 20 200 Q 150 50 350 150" fill="none" stroke="#FF6F61" strokeWidth="2" strokeDasharray="10 10"/>
         </svg>
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-between">
         <div>
            <div className="flex items-center gap-2 mb-2">
               <span className="relative flex h-3 w-3">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-3 w-3 bg-coral"></span>
               </span>
               <h3 className="font-heading text-white text-xs font-bold uppercase tracking-wider">Live AI Feed</h3>
            </div>
            <h4 className="text-white text-xl font-heading mb-6">Optimization in Progress</h4>
         </div>

         <div className="space-y-4">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 flex items-start gap-3">
               <div className="bg-deepTeal text-white p-2 rounded-lg text-lg">🌧️</div>
               <div>
                  <h5 className="text-white text-sm font-semibold">Weather Alert</h5>
                  <p className="text-gray-300 text-xs">Light rain expected in {trip?.userSelection?.location?.split(',')[0] || 'Kyoto'}. Rescheduling outdoor visit to Day 3.</p>
               </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 flex items-start gap-3">
               <div className="bg-gold text-navyBlue p-2 rounded-lg text-lg">✈️</div>
               <div>
                  <h5 className="text-white text-sm font-semibold">Flight Price Drop</h5>
                  <p className="text-gray-300 text-xs">Indigo just dropped ₹3,500 on your outbound to {trip?.userSelection?.location?.split(',')[0] || 'your destination'}. AI securing new rate.</p>
               </div>
            </div>
         </div>
      </div>
{/* Add global style block for the dash animation specific to this component if not in tailwind */}
<style dangerouslySetInnerHTML={{__html: `
@keyframes dash {
  to {
    stroke-dashoffset: -20;
  }
}
`}}>
</style>
    </div>
  );
}

export default RealTimeUpdates;
