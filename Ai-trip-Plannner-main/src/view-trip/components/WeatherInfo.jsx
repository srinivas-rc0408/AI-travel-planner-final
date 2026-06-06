import React from 'react'

function WeatherInfo({trip}) {
  const weatherForecast = trip?.tripData?.weatherForecast;

  if (!weatherForecast || weatherForecast.length === 0) {
    return null;
  }

  const getWeatherIcon = (condition) => {
      if (!condition) return '🌤️';
      const lowerCond = condition.toLowerCase();
      if (lowerCond.includes('sun') || lowerCond.includes('clear')) return '☀️';
      if (lowerCond.includes('rain') || lowerCond.includes('shower')) return '🌧️';
      if (lowerCond.includes('cloud')) return '☁️';
      if (lowerCond.includes('snow')) return '❄️';
      if (lowerCond.includes('storm') || lowerCond.includes('thunder')) return '⛈️';
      if (lowerCond.includes('wind')) return '💨';
      return '🌤️';
  }

  return (
    <div className='my-10'>
        <h2 className='font-bold text-xl mt-5 mb-4'>☀️ Expected Weather</h2>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-5'>
            {weatherForecast.map((weather, index) => (
                <div key={index} className='p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex flex-col justify-between hover:shadow-md transition-all border border-blue-100/50'>
                    <div>
                        <h3 className='font-medium text-xs text-gray-500 uppercase tracking-wider mb-1'>{weather.date}</h3>
                        <div className='flex items-center gap-3 mt-2'>
                            <span className='text-4xl drop-shadow-sm'>{getWeatherIcon(weather.weatherCondition)}</span>
                            <div>
                                <h2 className='font-bold text-xl text-gray-800'>{weather.averageTemperature}</h2>
                                <h3 className='text-sm font-semibold text-blue-600/80'>{weather.weatherCondition}</h3>
                            </div>
                        </div>
                    </div>
                    <div className='mt-4 pt-3 border-t border-blue-100/50'>
                        <p className='text-sm text-gray-600' title={weather.tips}>
                            <span className='font-medium mr-1'>Tip:</span> {weather.tips}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default WeatherInfo;
