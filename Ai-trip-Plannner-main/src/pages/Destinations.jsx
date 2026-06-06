import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import FeaturedDestinations from '@/components/custom/FeaturedDestinations';

function Destinations() {
  return (
    <div className='p-8 md:px-20 lg:px-44 xl:px-56 min-h-screen bg-white'>
      <div className="flex justify-between items-center mb-10">
        <h2 className='font-heading font-extrabold text-4xl text-navyBlue'>AI Featured Destinations</h2>
        <Link to="/">
          <Button variant="outline" className="border-deepTeal text-deepTeal rounded-full font-sans">
            Back to Home
          </Button>
        </Link>
      </div>
      
      <p className="text-gray-500 font-sans text-xl mb-12 max-w-3xl">
        Every high-fidelity recommendation is constructed around real geographic routing. Explore our top AI-mapped destinations.
      </p>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 h-[500px]'>
          <FeaturedDestinations />
          <div className="bg-gradient-to-br from-deepTeal to-navyBlue rounded-2xl p-8 shadow-xl flex flex-col justify-end relative overflow-hidden group">
              <img 
                 src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop" 
                 alt="Taj Mahal"
                 className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="relative z-10">
                 <h3 className="font-heading font-bold text-3xl text-white mb-2">Build Your Own</h3>
                 <p className="text-gray-200 mb-6 font-sans">Customize your own destination metrics using the interactive planner.</p>
                 <Link to="/create-trip">
                    <Button className="bg-coral hover:bg-white hover:text-coral text-white rounded-full">
                       Start Planning
                    </Button>
                 </Link>
              </div>
          </div>
      </div>
    </div>
  )
}

export default Destinations;
