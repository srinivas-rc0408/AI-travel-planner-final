import { db } from '@/service/firebaseConfig';
import React, { useEffect, useState } from 'react'
import { useNavigation } from 'react-router-dom';
import { collection, query, where, getDocs, doc, deleteDoc } from "firebase/firestore";
import { toast } from "sonner";
import UserTripCard from './components/UserTripCard';

function MyTrips() {
    const navigation=useNavigation();
    const [userTrips,setUserTrips] = useState([]);
    useEffect(() =>{
        GetUserTrips();
    },[])
    const GetUserTrips=async()=>{
        const user=JSON.parse(localStorage.getItem('user'));
        if(!user){
            navigation('/');
            return ;
        }
        setUserTrips([]); // Fetch işlemi başlamadan önce boş bir dizi olarak ayarla
        const q=query(collection(db,'AiTrips'),where('userEmail','==',user?.email))
        const querySnapshot = await getDocs(q);
        const trips = [];
        querySnapshot.forEach((doc) => {
            trips.push(doc.data());
        });
        setUserTrips(trips);
    }
    
    const handleDeleteTrip = async (tripId) => {
        try {
            await deleteDoc(doc(db, "AiTrips", tripId));
            setUserTrips(prev => prev.filter(trip => trip.id !== tripId));
            toast('Trip deleted successfully!');
        } catch (error) {
            console.error("Error deleting document: ", error);
            toast('Failed to delete trip.');
        }
    }
   
  return (
    <div className='px-5 mt-12 sm:px-10 md:px-32 lg:px-56 xl:px-72"'>
      <h2 className='font-heading font-extrabold text-4xl mb-10 text-navyBlue'>My Travel Intelligence Dashboard</h2>
      <div className='grid grid-cols-2 md:grid-cols-3 gap-5 my-3'>
        {userTrips?.length>0 ? userTrips.map((trip,index)=>(
            <UserTripCard trip={trip} key={index} onDelete={handleDeleteTrip} />
        ))
        : [1,2,3,4,5,6].map((item,index)=>(
            <div key={index} className='h-[200px] w-full bg-slate-200 animate-pulse rounded-xl'>
            </div>
        ))
        }
      </div>
    </div>
  )
}

export default MyTrips
