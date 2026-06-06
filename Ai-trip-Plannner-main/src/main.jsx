import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './components/custom/Header.jsx'
import { Toaster } from './components/ui/sonner.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google'
import './utils/apiTest.js' // Load API testing utility

// Lazy load route components for code splitting
const CreateTrip = lazy(() => import('./create-trip/index.jsx'))
const ViewTrip = lazy(() => import('./view-trip/[tripId]/index.jsx'))
const MyTrips = lazy(() => import('./my-trips/index.jsx'))

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <p className="text-lg text-gray-500">Loading...</p>
  </div>
)

const Recommendations = lazy(() => import('./pages/Recommendations.jsx'))
const Budgeting = lazy(() => import('./pages/Budgeting.jsx'))
const LiveFeed = lazy(() => import('./pages/LiveFeed.jsx'))
const Destinations = lazy(() => import('./pages/Destinations.jsx'))

const router = createBrowserRouter([
  {
  path:'/',
  element:<App/>
},
{
  path:'/create-trip',
  element:<Suspense fallback={<LoadingFallback />}><CreateTrip/></Suspense>
},
{
  path:'/view-trip/:tripId',
  element:<Suspense fallback={<LoadingFallback />}><ViewTrip/></Suspense>
},
{
  path:'/my-trips',
  element:<Suspense fallback={<LoadingFallback />}><MyTrips/></Suspense>
},
{
  path:'/recommendations',
  element:<Suspense fallback={<LoadingFallback />}><Recommendations/></Suspense>
},
{
  path:'/budgeting',
  element:<Suspense fallback={<LoadingFallback />}><Budgeting/></Suspense>
},
{
  path:'/live-feed',
  element:<Suspense fallback={<LoadingFallback />}><LiveFeed/></Suspense>
},
{
  path:'/destinations',
  element:<Suspense fallback={<LoadingFallback />}><Destinations/></Suspense>
}
])
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH_CLIENT_ID}>
      <Header/>
      <Toaster />
      <RouterProvider router={router}/>
    </GoogleOAuthProvider>
  </React.StrictMode> ,
)
