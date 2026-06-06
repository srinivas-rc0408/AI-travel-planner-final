import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { Trash } from 'lucide-react';

function UserTripCard({trip, onDelete}) {
  const [photoUrl,setPhotoUrl] = useState();

  useEffect(()=>{
    trip&&GetPlaceImg();
  },[trip])

  const GetPlaceImg=async()=>{
    const data={
      textQuery:trip?.userSelection?.location
    }
    const result= await GetPlaceDetails(data).then(resp=>{
      const PhotoUrl=PHOTO_REF_URL.replace('{NAME}',resp.data.places[0].photos[3].name)
      setPhotoUrl(PhotoUrl);
    })
  }
  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if(onDelete) {
      onDelete(trip?.id);
    }
  }

  return (
    <div className='group relative bg-white border border-gray-100 rounded-2xl hover:scale-[1.02] transition-all hover:shadow-xl hover:shadow-navyBlue/10 duration-300 overflow-hidden'>
     <Link to={'/view-trip/'+trip?.id}>
      <div className="overflow-hidden w-full h-[220px]">
        <img src={photoUrl} className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'/>
      </div>
      <div className='p-6 bg-gradient-to-t from-white via-white to-transparent'>
        <h2 className='font-heading font-bold text-xl text-navyBlue line-clamp-1 mb-1'>{trip?.userSelection?.location}</h2>
        <div className='flex gap-2 items-center mt-2'>
           <span className="text-xs text-white bg-deepTeal px-2 py-1 rounded-md font-semibold">{trip?.userSelection?.totalDays} Days</span>
           <span className="text-xs text-coral font-bold bg-coral/10 px-2 py-1 rounded-md">{trip?.userSelection?.budget}</span>
        </div>
      </div>
     </Link>
     
     <div className='absolute top-3 right-3' onClick={handleDelete}>
       <button className='bg-red-500/90 hover:bg-red-600 backdrop-blur-md text-white p-2 rounded-xl shadow-lg cursor-pointer transition-colors active:scale-95'>
        <Trash size={16} />
       </button>
     </div>
    </div>
  )
}

export default UserTripCard
