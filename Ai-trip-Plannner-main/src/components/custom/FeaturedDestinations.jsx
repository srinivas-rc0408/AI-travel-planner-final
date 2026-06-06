import React from 'react';

function FeaturedDestinations() {
  const destinations = [
    {
      name: "Kerala Backwaters",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop", 
      realImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop", 
      itinerary: "Navigate the serene backwaters on a traditional houseboat.",
    },
    {
      name: "Jaipur, Rajasthan",
      image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=800&auto=format&fit=crop",
      realImage: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=800&auto=format&fit=crop", 
      itinerary: "Discover the Pink City's majestic forts, AI mapped.",
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 h-full min-h-[300px] flex flex-col justify-between">
      <div className="flex justify-between items-center mb-4 px-2">
        <h3 className="font-heading font-bold text-navyBlue text-lg">Top AI Picks</h3>
        <span className="text-coral text-xs font-bold uppercase tracking-wider cursor-pointer hover:text-deepTeal">View All</span>
      </div>

      <div className="flex flex-col gap-3 flex-1">
        {destinations.map((dest, i) => (
          <div key={i} className="relative w-full flex-1 rounded-xl overflow-hidden group cursor-pointer">
            <img 
              src={dest.realImage} 
              alt={dest.name} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-navyBlue/30 transition-opacity duration-300 group-hover:bg-navyBlue/60" />
            
            {/* Content */}
            <div className="absolute inset-0 p-4 flex flex-col justify-end">
               <h4 className="font-heading font-bold text-white text-lg drop-shadow-md transform translate-y-2 transition-transform duration-300 group-hover:-translate-y-4">{dest.name}</h4>
               
               <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 absolute bottom-4 left-4 right-4">
                  <p className="text-white text-xs leading-snug border-l-2 border-gold pl-2">
                    {dest.itinerary}
                  </p>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeaturedDestinations;
