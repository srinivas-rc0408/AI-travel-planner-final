import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

function MoodBoard({ trip }) {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    if (trip) GetMoodPhotos();
  }, [trip]);

  const GetMoodPhotos = async () => {
    try {
      const data = {
        textQuery: trip?.userSelection?.location
      };
      const result = await GetPlaceDetails(data);
      if (result?.data?.places?.[0]?.photos) {
          const placePhotos = result.data.places[0].photos;
          const photoUrls = placePhotos.slice(0, 5).map(photo => 
              PHOTO_REF_URL.replace('{NAME}', photo.name)
          );
          setPhotos(photoUrls);
      }
    } catch (error) {
      console.error("Error fetching mood board photos", error);
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${trip?.userSelection?.location} Trip Mood Board`,
          text: `Check out my ${trip?.userSelection?.vibe || 'awesome'} trip to ${trip?.userSelection?.location}!`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast("Link copied to clipboard!");
      }
    } catch (err) {
      console.error('Share failed', err);
    }
  };

  if (!photos || photos.length === 0) return null;

  return (
    <div className='my-10'>
      <div className='flex justify-between items-center mb-5'>
        <h2 className='font-bold text-2xl'>
          Your "{trip?.userSelection?.vibe || 'Trip'}" Mood Board
        </h2>
        <Button onClick={handleShare} variant="outline" className="border-primary text-primary">
          Share Preview
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {photos[0] && (
            <div className="md:col-span-2 md:row-span-2 relative group rounded-2xl overflow-hidden">
                <img src={photos[0]} alt="Mood 1" className="w-full h-full object-cover aspect-square hover:scale-105 transition-all duration-500" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
            </div>
        )}
        {photos.slice(1).map((url, i) => (
            <div key={i} className="relative group rounded-2xl overflow-hidden">
                <img src={url} alt={`Mood ${i+2}`} className="w-full h-full object-cover aspect-square hover:scale-105 transition-all duration-500" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
            </div>
        ))}
      </div>
    </div>
  );
}

export default MoodBoard;
