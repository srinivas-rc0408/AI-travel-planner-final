import { Button } from '@/components/ui/button';
import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { Link } from 'react-router-dom';

function PlaceCardItem({ place }) {
    const [photoUrl, setPhotoUrl] = useState();

    useEffect(() => {
        place && GetPlaceImg();
    }, [place])

    const GetPlaceImg = async () => {
        const data = {
            textQuery: place.placeName
        }
        try {
            const result = await GetPlaceDetails(data);
            const photo = result?.data?.places?.[0]?.photos?.[3] || result?.data?.places?.[0]?.photos?.[0];
            if (photo) {
                const PhotoUrl = PHOTO_REF_URL.replace('{NAME}', photo.name);
                setPhotoUrl(PhotoUrl);
            }
        } catch (error) {
            console.error('Error fetching place photo:', error);
        }
    }
    return (
        <div>
            <Link to={'https://www.google.com/maps/search/?api=1&query=' + place?.placeName + "," + place?.geoCoordinates} target='_blank'>
                <div className='group my-4 bg-white p-3 border border-slate-100 rounded-2xl flex flex-col md:flex-row hover:scale-[1.02] transition-all hover:shadow-xl hover:shadow-primary/5 cursor-pointer duration-300 relative items-center gap-4'>
                    <div className='w-full md:w-[140px] h-[140px] flex-shrink-0 overflow-hidden rounded-xl'>
                        <img src={photoUrl ? photoUrl : '/road-trip-vacation.jpg'} className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500' />
                    </div>
                    <div className='flex-1 pr-2 pb-2 md:pb-0'>
                        <h2 className='font-bold text-xs text-primary bg-primary/10 inline-block px-2 py-1 rounded-md mb-1'>{place.time}</h2>
                        <h2 className='font-extrabold text-xl text-slate-800 line-clamp-1'>{place.placeName}</h2>
                        <p className='text-sm text-slate-500 line-clamp-2 my-1'>{place.placeDetails}</p>
                        <div className='flex flex-wrap gap-2 items-center mt-2'>
                            <h2 className='font-medium text-xs text-slate-700 bg-slate-100 px-2 py-1 rounded-md'>{place.ticketPricing}</h2>
                            <h2 className='font-bold text-sm text-yellow-500 flex items-center gap-1'>⭐ {place.rating}</h2>
                        </div>
                    </div>
                    <div className='hidden md:block absolute right-4 bottom-4'>
                        <Button className='rounded-full h-10 w-10 p-0 shadow border group-hover:scale-110 transition-transform bg-primary text-white hover:bg-primary/90'>
                            <FaLocationDot />
                        </Button>
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default PlaceCardItem
