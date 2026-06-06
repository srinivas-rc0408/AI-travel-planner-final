import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react'



function InfoSection({trip}) {
  const [photoUrl,setPhotoUrl] = useState();
  useEffect(()=>{
    trip&&GetPlaceImg();
  },[trip])

  const GetPlaceImg=async()=>{
    const data={
      textQuery:trip?.userSelection?.location
    }
    const result= await GetPlaceDetails(data).then(resp=>{
      // console.log(resp.data.places[0].photos[3].name)
      const PhotoUrl=PHOTO_REF_URL.replace('{NAME}',resp.data.places[0].photos[3].name)
      setPhotoUrl(PhotoUrl);
     
    })
  }
  return (
    <div>
      <img src={photoUrl ? photoUrl : '/road-trip-vacation.jpg'}  className='h-[330px] w-full object-cover rounded-xl shadow-lg'/>
       <div className='flex justify-between items-center'>
            <div className='my-6 flex flex-col gap-2'>
                <h2 className='font-heading font-extrabold text-[40px] text-navyBlue'>{trip?.userSelection?.location}</h2>
                <div className='flex flex-wrap gap-4 mt-2'>
                    <h2 className='bg-deepTeal/10 text-deepTeal font-semibold rounded-full p-2 px-4 shadow-sm text-sm border border-deepTeal/20'>📅 {trip?.userSelection?.arrivalDate}</h2>
                    <h2 className='bg-deepTeal/10 text-deepTeal font-semibold rounded-full p-2 px-4 shadow-sm text-sm border border-deepTeal/20'>🗓️ {trip?.userSelection?.totalDays} Days</h2>
                    <h2 className='bg-deepTeal/10 text-deepTeal font-semibold rounded-full p-2 px-4 shadow-sm text-sm border border-deepTeal/20'>👩‍👧‍👦 {trip?.userSelection?.traveler} People</h2>
                    <h2 className='bg-coral/10 text-coral font-bold rounded-full p-2 px-4 shadow-sm text-sm border border-coral/20'>💵 {trip?.userSelection?.budget} Budget </h2>
                </div>
            </div>
       </div>
    </div>
  )
}

export default InfoSection
