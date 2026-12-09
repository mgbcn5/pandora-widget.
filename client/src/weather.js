
const weatherConditions = {
  0: 'Clear sky',
  1: 'Mostly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Freezing fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Heavy drizzle',
  56: 'Light freezing drizzle',
  57: 'Freezing drizzle',
  61: 'Light rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Light snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Light rain showers',
  81: 'Rain showers',
  82: 'Heavy rain showers',
  85: 'Light snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Severe thunderstorm with hail'
};

export async function getWeather(
  city = 'Calgary',
  measurement = 'metric'
) {

  const isImperial =
    measurement === 'imperial' || measurement === 'f';

  const temperatureUnit =
    isImperial ? 'fahrenheit' : 'celsius';

  const windSpeedUnit =
    isImperial ? 'mph' : 'kmh';

  // Find the requested city
  const locationResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
  );

  if (!locationResponse.ok) {
    throw new Error('Unable to search for this city.');
  }

  const locationData = await locationResponse.json();

  if (!locationData.results?.length) {
    throw new Error('City not found. Please try another city.');
  }

  const location = locationData.results[0];

  // Retrieve current weather
  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=${temperatureUnit}&wind_speed_unit=${windSpeedUnit}&timezone=auto`
  );

  if (!weatherResponse.ok) {
    throw new Error('Unable to retrieve weather information.');
  }

  const weatherData = await weatherResponse.json();
  const current = weatherData.current;

  return {
    city: location.name,
    region: location.admin1 || '',
    country: location.country || '',
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    humidity: current.relative_humidity_2m,
    wind: Math.round(current.wind_speed_10m),
    condition:
      weatherConditions[current.weather_code] ||
      'Unknown conditions',
    weatherCode: current.weather_code,
    unit: isImperial ? '°F' : '°C',
    windUnit: isImperial ? 'mph' : 'km/h',
    measurement: isImperial ? 'imperial' : 'metric'
  };
}
