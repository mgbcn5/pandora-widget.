
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach
} from 'vitest';

import { getWeather } from '../weather';

describe('Pandora Weather API', () => {

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function mockWeather(temperature, wind) {

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [
          {
            name: 'Calgary',
            admin1: 'Alberta',
            country: 'Canada',
            latitude: 51.04,
            longitude: -114.07
          }
        ]
      })
    });

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: temperature,
          apparent_temperature: temperature - 2,
          relative_humidity_2m: 65,
          wind_speed_10m: wind,
          weather_code: 2
        }
      })
    });
  }

  // Test Metric measurements
  it('returns weather in Metric units', async () => {

    mockWeather(10, 15);

    const weather = await getWeather('Calgary', 'metric');

    expect(weather.city).toBe('Calgary');
    expect(weather.temperature).toBe(10);
    expect(weather.unit).toBe('°C');
    expect(weather.wind).toBe(15);
    expect(weather.windUnit).toBe('km/h');

    expect(fetch.mock.calls[1][0])
      .toContain('temperature_unit=celsius');

    expect(fetch.mock.calls[1][0])
      .toContain('wind_speed_unit=kmh');
  });

  // Test Imperial measurements
  it('returns weather in Imperial units', async () => {

    mockWeather(50, 9);

    const weather = await getWeather('Calgary', 'imperial');

    expect(weather.temperature).toBe(50);
    expect(weather.unit).toBe('°F');
    expect(weather.wind).toBe(9);
    expect(weather.windUnit).toBe('mph');

    expect(fetch.mock.calls[1][0])
      .toContain('temperature_unit=fahrenheit');

    expect(fetch.mock.calls[1][0])
      .toContain('wind_speed_unit=mph');
  });

  // Test weather condition
  it('displays the correct weather condition', async () => {

    mockWeather(10, 15);

    const weather = await getWeather('Calgary');

    expect(weather.condition).toBe('Partly cloudy');
    expect(weather.humidity).toBe(65);
  });

  // Test invalid city
  it('handles a city that cannot be found', async () => {

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: []
      })
    });

    await expect(
      getWeather('InvalidCity')
    ).rejects.toThrow('City not found');
  });

  // Test API failure
  it('handles a failed location request', async () => {

    fetch.mockResolvedValueOnce({
      ok: false
    });

    await expect(
      getWeather('Calgary')
    ).rejects.toThrow('Unable to search for this city');
  });

});
