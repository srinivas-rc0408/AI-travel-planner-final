import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import RealTimeUpdates from '@/components/custom/RealTimeUpdates';

function LiveFeed() {
  return (
    <div className='p-8 md:px-20 lg:px-44 xl:px-56 min-h-screen bg-gray-50'>
      <div className="flex justify-between items-center mb-10">
        <h2 className='font-heading font-extrabold text-4xl text-navyBlue'>Live Real-Time Updates</h2>
        <Link to="/">
          <Button variant="outline" className="border-deepTeal text-deepTeal rounded-full font-sans bg-white">
            Back to Home
          </Button>
        </Link>
      </div>
      
      <p className="text-gray-500 font-sans text-xl mb-12 max-w-3xl">
        Monitor your active itinerary logic. We tap into global weather and flight APIs to dynamically adjust your schedule in real-time, preventing disruptions.
      </p>

      <div className='grid grid-cols-1 gap-8'>
          <RealTimeUpdates />
      </div>
    </div>
  )
}

export default LiveFeed;
