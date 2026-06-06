import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import TailoredRecommendations from '@/components/custom/TailoredRecommendations';

function Recommendations() {
  return (
    <div className='p-8 md:px-20 lg:px-44 xl:px-56 min-h-screen bg-white'>
      <div className="flex justify-between items-center mb-10">
        <h2 className='font-heading font-extrabold text-4xl text-navyBlue'>Tailored Recommendations</h2>
        <Link to="/">
          <Button variant="outline" className="border-deepTeal text-deepTeal rounded-full font-sans">
            Back to Home
          </Button>
        </Link>
      </div>
      
      <p className="text-gray-500 font-sans text-xl mb-12 max-w-3xl">
        Dive deeper into your AI-curated options. We analyze millions of data points to guarantee 98% match scores for the heritage sites and luxury experiences below.
      </p>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 h-[400px]'>
          <TailoredRecommendations />
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-inner flex flex-col justify-center gap-6">
              <h3 className="font-heading font-bold text-2xl text-deepTeal">Expanded Logic</h3>
              <ul className="space-y-4 font-sans text-gray-600">
                 <li className="flex items-center gap-3"><span className="text-coral">✔️</span> Optimized for low-foot-traffic hours.</li>
                 <li className="flex items-center gap-3"><span className="text-coral">✔️</span> Incorporates VIP skip-the-line access.</li>
                 <li className="flex items-center gap-3"><span className="text-coral">✔️</span> Direct transport routing included.</li>
              </ul>
              <Button className="mt-4 bg-deepTeal hover:bg-navyBlue text-white rounded-full">Explore Options</Button>
          </div>
      </div>
    </div>
  )
}

export default Recommendations;
