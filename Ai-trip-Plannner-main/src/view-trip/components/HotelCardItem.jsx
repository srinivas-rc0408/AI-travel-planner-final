import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function HotelCardItem({item}) {
    const [photoUrl,setPhotoUrl] = useState();

    useEffect(()=>{
      item&&GetPlaceImg();
    },[item])
  
    const GetPlaceImg = async () => {
      const data = {
        textQuery: item?.hotelName
      }
      try {
        const result = await GetPlaceDetails(data);
        const photo = result?.data?.places?.[0]?.photos?.[3] || result?.data?.places?.[0]?.photos?.[0];
        if (photo) {
          const PhotoUrl = PHOTO_REF_URL.replace('{NAME}', photo.name);
          setPhotoUrl(PhotoUrl);
        }
      } catch (error) {
        console.error('Error fetching hotel photo:', error);
      }
    }
  return (
    <div>
      <Link to={'https://www.google.com/maps/search/?api=1&query='+item?.hotelName+ "," +item?.hotelAddress} target='_blank'>
        <div className='group bg-white border border-slate-100 rounded-2xl overflow-hidden hover:scale-[1.03] transition-all cursor-pointer hover:shadow-xl hover:shadow-primary/10 relative'>
            <div className="overflow-hidden w-full h-[200px]">
                <img src={photoUrl ? photoUrl : '/road-trip-vacation.jpg'}  className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'/>
            </div>
            <div className='p-4'>
                <h2 className='font-bold text-lg text-slate-800 line-clamp-1'>{item?.hotelName}</h2>
                <h2 className='text-xs text-slate-500 mt-1 flex items-center gap-1 line-clamp-1'>📍 {item?.hotelAddress} </h2>
                <div className='flex justify-between items-center mt-3'>
                    <h2 className='text-sm font-semibold text-primary bg-primary/10 px-2 py-1 rounded-md'>💰 {item?.price}</h2>
                    <h2 className='text-sm font-bold text-yellow-500'>⭐ {item?.rating} </h2>
                </div>
            </div>
        </div>
      </Link>    
    </div>
  )
}

export default HotelCardItem
