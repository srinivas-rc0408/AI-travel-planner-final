import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import SmartBudgeting from '@/components/custom/SmartBudgeting';

function Budgeting() {
  return (
    <div className='p-8 md:px-20 lg:px-44 xl:px-56 min-h-screen bg-white'>
      <div className="flex justify-between items-center mb-10">
        <h2 className='font-heading font-extrabold text-4xl text-navyBlue'>Smart Budgeting</h2>
        <Link to="/">
          <Button variant="outline" className="border-deepTeal text-deepTeal rounded-full font-sans">
            Back to Home
          </Button>
        </Link>
      </div>
      
      <p className="text-gray-500 font-sans text-xl mb-12 max-w-3xl">
        Predictive financial metrics mapped to your itinerary. We index live flight APIs and fluctuating lodging costs to lock in your projected travel logic securely.
      </p>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          <SmartBudgeting />
          <div className="bg-navyBlue rounded-2xl p-8 border border-gray-100 shadow-xl flex flex-col justify-center gap-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                  <span className="font-heading text-9xl">₹</span>
              </div>
              <h3 className="font-heading font-bold text-2xl text-gold relative z-10">Expense Control</h3>
              <p className="font-sans text-gray-300 relative z-10">
                 The AI has tracked historical dips in flight prices for your window and recommends purchasing flights within the next 48 hours for maximum savings. 
              </p>
              <div className="mt-4 bg-white/10 p-4 rounded-xl relative z-10 backdrop-blur-sm border border-white/20">
                 <h4 className="text-sm font-bold text-coral">Action Recommended</h4>
                 <p className="text-xs mt-1 text-gray-200">Configure Auto-Book</p>
              </div>
          </div>
      </div>
    </div>
  )
}

export default Budgeting;
