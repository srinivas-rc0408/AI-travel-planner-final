export const SelectBudgetOptions=[
    {
        id:1,
        title:'Cheap',
        desc:"Stay conscious of costs",
        icon:'💵',
    },
    {
        id:2,
        title:'Moderate',
        desc:"Keep cost on the average side",
        icon:'💰',
    },
    {
        id:3,
        title:'Luxury',
        desc:"Don't worry about cost",
        icon:'💎',
    },
]

export const SelectTravelList=[
    {
        id:1,
        title:'Just Me',
        desc:"A sole traveles",
        icon:'🙋🏾‍♀️',
        people:'1',
    },
    {
        id:2,
        title:'A couple',
        desc:"Two travelers",
        icon:'👫🏾',
        people:'2',
    },
    {
        id:3,
        title:'Family',
        desc:"A group of fun loving adv",
        icon:'🏡',
        people:'3 to 5 people',
    },
    {
        id:4,
        title:'Friends',
        desc:"A bunch of thrill-seekers",
        icon:'👩‍👩‍👦‍👦',
        people:'5 to 12 people',
    },
]


export const SelectVibeOptions=[
    {
        id:1,
        title:'Romantic',
        desc:"Couples getaway vibe",
        icon:'❤️',
    },
    {
        id:2,
        title:'Adventure',
        desc:"Thrill and excitement",
        icon:'⛰️',
    },
    {
        id:3,
        title:'Relaxing',
        desc:"Unwind and de-stress",
        icon:'💆',
    },
    {
        id:4,
        title:'Cultural',
        desc:"Immerse in local traditions",
        icon:'🏛️',
    },
]

export const SelectPersonaOptions=[
    {
        id:1,
        title:'The Explorer',
        desc:"Wants to see everything",
        icon:'🧭',
    },
    {
        id:2,
        title:'The Foodie',
        desc:"Travels for culinary delights",
        icon:'🍔',
    },
    {
        id:3,
        title:'The Chiller',
        desc:"Prefers slow, easy days",
        icon:'🍹',
    },
]

export const AI_PROMPT='You are an expert travel planner. The user has the travel persona "{persona}". Generate a highly accurate Travel Plan with a "{vibe}" vibe for Location: {location}, for {totalDays} Days for {traveler} with a {budget} budget starting from Arrival Date: {arrivalDate}. Ensure all locations exist and geographical routes make sense. Give me a Hotels options list with HotelName, Hotel address, realistic Price, hotel image url, accurate geo coordinates, rating, and descriptions. Also suggest a geographically logical itinerary tailored to the "{vibe}" vibe and "{persona}" persona. For each day, group places that are close together. For each place in the "plan" array, provide: placeName, Place Details, Place Image Url, Geo Coordinates, accurate Ticket Pricing, rating, and optimal Time to visit (e.g. "09:00 AM - 11:30 AM"). Please also estimate the expected weather for the following dates. Output MUST be strictly in JSON format containing a "hotelOptions" array, an "itinerary" array (which has "day" and "plan" arrays), and a "weatherForecast" array. Each object in "weatherForecast" should have "date", "averageTemperature", "weatherCondition" (e.g. Sunny, Rainy), and "tips".'