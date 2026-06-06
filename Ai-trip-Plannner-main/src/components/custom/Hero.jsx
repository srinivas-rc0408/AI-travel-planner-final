import React, { useEffect, useState } from 'react';
import { db } from '@/service/firebaseConfig';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';
import TailoredRecommendations from './TailoredRecommendations';
import SmartBudgeting from './SmartBudgeting';
import RealTimeUpdates from './RealTimeUpdates';
import FeaturedDestinations from './FeaturedDestinations';

function Hero() {
  const [latestTrip, setLatestTrip] = useState(null);

  useEffect(() => {
    fetchLatestTrip();
  }, []);

  const fetchLatestTrip = async () => {
    try {
       const user = JSON.parse(localStorage.getItem('user'));
       if (!user) return;
       
       const q = query(collection(db, 'AiTrips'), where('userEmail', '==', user?.email));
       const querySnapshot = await getDocs(q);
       
       let trips = [];
       querySnapshot.forEach((doc) => {
          trips.push(doc.data());
       });
       
       if (trips.length > 0) {
          // Sort by id descending (id is Date.now() string)
          trips.sort((a,b) => Number(b.id) - Number(a.id));
          setLatestTrip(trips[0]);
       }
    } catch (e) {
       console.error("Error fetching trip for hero", e);
    }
  };

  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl px-4 py-16 gap-12">
      {/* Headlines & CTA */}
      <div className="flex flex-col items-center gap-6 text-center max-w-3xl">
         <h2 className="font-heading font-bold text-coral text-sm md:text-base uppercase tracking-widest">
            The Dynamic Intelligence Layer
         </h2>
         <h1 className="font-heading font-extrabold text-[40px] md:text-[56px] leading-[1.1] text-navyBlue">
            Optimize Your Next Adventure <br className="hidden md:block"/> with <span className="text-transparent bg-clip-text bg-gradient-to-r from-deepTeal to-coral">Data-Driven AI</span>
         </h1>
         <p className="font-sans text-lg md:text-xl text-gray-500 max-w-2xl">
            Experience travel planning powered by intelligent data overlays, real-time logistics mapping, and predictive personalized scheduling—all at your fingertips.
         </p>
         
         <div className="flex gap-4 mt-4">
            <Link to={'/create-trip'}>
               <Button className="bg-deepTeal hover:bg-navyBlue text-white font-sans text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                  Initialize Trip Planner
               </Button>
            </Link>
         </div>
      </div>

      {/* Dynamic Intelligence Layer - Module Grid */}
      <div className="w-full mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
         {/* Top Left (Large span) or standard grid. Let's make it a bento box layout */}
         <div className="md:col-span-2 transition-transform hover:-translate-y-1">
            <Link to="/recommendations">
               <TailoredRecommendations trip={latestTrip} />
            </Link>
         </div>
         <div className="md:col-span-1 transition-transform hover:-translate-y-1">
            <Link to="/budgeting">
               <SmartBudgeting trip={latestTrip} />
            </Link>
         </div>
         <div className="md:col-span-1 transition-transform hover:-translate-y-1">
            <Link to="/live-feed">
               <RealTimeUpdates trip={latestTrip} />
            </Link>
         </div>
         <div className="md:col-span-2 transition-transform hover:-translate-y-1">
            <Link to="/destinations">
               <FeaturedDestinations trip={latestTrip} />
            </Link>
         </div>
      </div>
    </div>
  )
}

export default Hero
