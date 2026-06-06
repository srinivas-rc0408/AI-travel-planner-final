import axios from "axios"

const BASE_URL ='https://places.googleapis.com/v1/places:searchText'

const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;

if (!apiKey) {
  console.error("Google Places API Key is missing! Check your .env file");
} else {
  console.log("Google Places API Key loaded successfully");
}

const config={
    headers:{
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.photos,places.displayName,places.id'
    }
}

export const GetPlaceDetails=(data) => {
  console.log("Calling Google Places API with data:", data);
  return axios.post(BASE_URL, data, config)
    .then(response => {
      console.log("Google Places API response:", response.data);
      return response;
    })
    .catch(error => {
      console.error("Google Places API error:", error.response?.data || error.message);
      throw error;
    });
}

export const PHOTO_REF_URL = `https://places.googleapis.com/v1/{NAME}/media?maxHeightPx=600&maxWidthPx=600&key=${apiKey}`;