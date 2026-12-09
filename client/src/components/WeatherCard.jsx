
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudFog,
  CloudLightning,
  Droplets,
  Wind,
  Thermometer,
  MapPin
} from 'lucide-react';

// Weather icon component
function WeatherIcon({ code }) {

  const iconProps = {
    size: 64,
    strokeWidth: 1.4,
    className: 'weather-icon',
    'aria-hidden': true
  };

  if (code === 0) {
    return <Sun {...iconProps} />;
  }

  if (code === 1 || code === 2) {
    return <CloudSun {...iconProps} />;
  }

  if (code === 3) {
    return <Cloud {...iconProps} />;
  }

  if (code === 45 || code === 48) {
    return <CloudFog {...iconProps} />;
  }

  if (code >= 95) {
    return <CloudLightning {...iconProps} />;
  }

  if (
    (code >= 71 && code <= 77) ||
    code === 85 ||
    code === 86
  ) {
    return <CloudSnow {...iconProps} />;
  }

  return <CloudRain {...iconProps} />;
}

// Main weather card
function WeatherCard({ weather }) {

  if (!weather) return null;

  return (
    <section
      className="weather-card"
      aria-label={`Current weather in ${weather.city}`}
    >

      {/* Location */}
      <div className="weather-location">

        <MapPin size={15} />

        <span>
          {[weather.city, weather.region]
            .filter(Boolean)
            .join(', ')}
        </span>

      </div>

      {/* Current Weather */}
      <div className="weather-main">

        <div>

          <h3>
            {weather.temperature}{weather.unit}
          </h3>

          <p>{weather.condition}</p>

        </div>

        <WeatherIcon code={weather.weatherCode} />

      </div>

      {/* Weather Details */}
      <div className="weather-details">

        <div className="weather-detail">

          <Thermometer size={18} />

          <span>Feels like</span>

          <strong>
            {weather.feelsLike}{weather.unit}
          </strong>

        </div>

        <div className="weather-detail">

          <Droplets size={18} />

          <span>Humidity</span>

          <strong>
            {weather.humidity}%
          </strong>

        </div>

        <div className="weather-detail">

          <Wind size={18} />

          <span>Wind</span>

          <strong>
            {weather.wind} km/h
          </strong>

        </div>

      </div>

      {/* Weather Attribution */}
      <small className="weather-source">
        Weather data by Open-Meteo
      </small>

    </section>
  );
}

export default WeatherCard;
