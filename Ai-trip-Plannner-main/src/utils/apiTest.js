// API Testing Utility
export const testApis = async () => {
  console.log("=== API Testing Started ===");
  
  // Test 1: Google Places API
  console.log("\n1. Testing Google Places API...");
  try {
    const placesApiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;
    if (!placesApiKey) {
      console.error("❌ Google Places API Key is missing!");
    } else {
      console.log("✓ Google Places API Key found");
      
      // Test with a simple places search
      const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': placesApiKey,
          'X-Goog-FieldMask': 'places.displayName'
        },
        body: JSON.stringify({
          textQuery: 'Indian restaurants in New York'
        })
      });
      
      const data = await response.json();
      if (response.ok) {
        console.log("✓ Google Places API is working!");
        console.log("Response:", data);
      } else {
        console.error("❌ Google Places API error:", data);
      }
    }
  } catch (error) {
    console.error("❌ Google Places API test failed:", error.message);
  }
  
  // Test 2: Google Gemini API
  console.log("\n2. Testing Google Gemini API...");
  try {
    const geminiKey = import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY;
    if (!geminiKey) {
      console.error("❌ Gemini API Key is missing!");
    } else {
      console.log("✓ Gemini API Key found");
      
      // Test with a simple API call to generative language API
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: "Hello"
            }]
          }]
        })
      });
      
      const data = await response.json();
      if (response.ok) {
        console.log("✓ Google Gemini API is working!");
        console.log("Response:", data);
      } else {
        console.error("❌ Google Gemini API error:", data);
      }
    }
  } catch (error) {
    console.error("❌ Google Gemini API test failed:", error.message);
  }
  
  // Test 3: OpenAI API
  console.log("\n3. Testing OpenAI API...");
  try {
    const openaiKey = import.meta.env.VITE_OPENAI_API_KEY;
    if (!openaiKey) {
      console.error("❌ OpenAI API Key is missing!");
    } else {
      console.log("✓ OpenAI API Key found");
      
      // Test with a simple API call
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openaiKey}`
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: "Hello" }],
          max_tokens: 10
        })
      });
      
      const data = await response.json();
      if (response.ok) {
        console.log("✓ OpenAI API is working!");
        console.log("Response:", data);
      } else {
        console.error("❌ OpenAI API error:", data);
      }
    }
  } catch (error) {
    console.error("❌ OpenAI API test failed:", error.message);
  }
  
  // Test 4: Google OAuth
  console.log("\n4. Testing Google OAuth Setup...");
  try {
    const clientId = import.meta.env.VITE_GOOGLE_AUTH_CLIENT_ID;
    if (!clientId) {
      console.error("❌ Google Auth Client ID is missing!");
    } else {
      console.log("✓ Google Auth Client ID found:", clientId);
      console.log("✓ Google OAuth is configured");
    }
  } catch (error) {
    console.error("❌ Google OAuth test failed:", error.message);
  }
  
  // Test 5: Firebase
  console.log("\n5. Testing Firebase Setup...");
  try {
    const { db } = await import('@/service/firebaseConfig');
    if (db) {
      console.log("✓ Firebase Firestore is initialized!");
    }
  } catch (error) {
    console.error("❌ Firebase test failed:", error.message);
  }
  
  console.log("\n=== API Testing Completed ===");
};

// Call this function from browser console: testApis()
window.testApis = testApis;
