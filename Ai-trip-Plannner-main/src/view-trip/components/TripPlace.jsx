import React, { useState, useEffect } from 'react'
import PlaceCardItem from './PlaceCardItem';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortablePlace({ id, place }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <PlaceCardItem place={place} />
    </div>
  );
}

function TripPlace({trip}) {
  const [itinerary, setItinerary] = useState([]);

  useEffect(() => {
    if (trip?.tripData?.itinerary) {
      setItinerary(trip.tripData.itinerary);
    }
  }, [trip]);

  const handleDragEnd = (event, dayIndex) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setItinerary((items) => {
        const newItinerary = [...items];
        const dayArr = newItinerary[dayIndex].plan || newItinerary[dayIndex].places || newItinerary[dayIndex].itinerary || newItinerary[dayIndex].activities || [];
        const oldIndex = dayArr.findIndex((p) => p.placeName === active.id);
        const newIndex = dayArr.findIndex((p) => p.placeName === over.id);
        
        const newDayArr = arrayMove(dayArr, oldIndex, newIndex);
        if(newItinerary[dayIndex].plan) newItinerary[dayIndex].plan = newDayArr;
        else if(newItinerary[dayIndex].places) newItinerary[dayIndex].places = newDayArr;
        
        return newItinerary;
      });
    }
  };

  return (
    <div className='my-8'>
      <h2 className='font-heading font-extrabold text-3xl text-navyBlue'>Routing Itinerary</h2>
      <div className="mt-4">
        {itinerary?.map((item, i)=>(
            <div key={i} className="mb-6">
                <h2 className='font-heading font-semibold text-lg text-deepTeal mb-2'>Day {item?.day}</h2>
                <div className='grid md:grid-cols-2 gap-4'>
                      <DndContext 
                        collisionDetection={closestCenter}
                        onDragEnd={(e) => handleDragEnd(e, i)}
                      >
                        <SortableContext 
                          items={(item.plan || item.places || item.itinerary || item.activities || []).map(p => p.placeName)}
                          strategy={verticalListSortingStrategy}
                        >
                          {(item.plan || item.places || item.itinerary || item.activities || [])?.map((place, index)=>(
                              <SortablePlace key={place.placeName} id={place.placeName} place={place}/>
                            ))}
                        </SortableContext>
                      </DndContext>
                    </div>
        </div>
        ))}
      </div>
    </div>
  )
}

export default TripPlace
