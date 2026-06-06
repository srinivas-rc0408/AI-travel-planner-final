import React from 'react';

function SmartBudgeting({ trip }) {
  const budgetData = [
    { label: "Flights", percentage: 40, color: "bg-deepTeal" },
    { label: "Lodging", percentage: 35, color: "bg-navyBlue" },
    { label: "Activities", percentage: 15, color: "bg-coral" },
    { label: "Dining", percentage: 10, color: "bg-gold" },
  ];

  let estimatedTotal = 350000; // Default ₹3,50,000 equivalent to $4,250
  if (trip?.userSelection) {
     const days = trip.userSelection.totalDays || 1;
     const budgetLvl = trip.userSelection.budget;
     let dailyRate = 5000;
     if (budgetLvl === 'Cheap') dailyRate = 2000;
     else if (budgetLvl === 'Moderate') dailyRate = 5000;
     else if (budgetLvl === 'Luxury') dailyRate = 15000;
     
     estimatedTotal = dailyRate * days;
  }
  const formattedBudget = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(estimatedTotal);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 h-full min-h-[300px] flex flex-col border border-gray-100 relative overflow-hidden group">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative z-10 flex-1">
        <h3 className="font-heading font-bold text-navyBlue text-xl mb-1">
           Smart Budget: {trip?.userSelection?.location?.split(',')[0] || 'Logic'}
        </h3>
        <p className="text-sm text-gray-500 mb-6">Historical price vs. projected expenses</p>

        <div className="space-y-4">
          {budgetData.map((item, index) => (
            <div key={index} className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-semibold text-gray-600">
                <span>{item.label}</span>
                <span>{item.percentage}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div 
                  className={`${item.color} h-2.5 rounded-full transition-all duration-1000 group-hover:opacity-100 opacity-80`} 
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-gray-100 flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400">Total Projected</span>
              <span className="font-heading font-bold text-lg text-deepTeal">{formattedBudget}</span>
            </div>
            <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-coral/20 border-2 border-white flex items-center justify-center text-coral text-xs font-bold shadow-sm">AI</div>
                <div className="w-8 h-8 rounded-full bg-deepTeal/20 border-2 border-white flex items-center justify-center text-deepTeal text-xs font-bold shadow-sm">📊</div>
            </div>
        </div>
      </div>
    </div>
  );
}

export default SmartBudgeting;
