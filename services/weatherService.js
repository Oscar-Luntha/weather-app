class WeatherService {
  constructor() {
    this.baseUrl = "https://api.open-meteo.com/v1/forecast";
  }

  async getWeatherByCoords(coords) {
    const url = new URL(this.baseUrl);
    url.search = new URLSearchParams({
      latitude: String(coords.latitude),
      longitude: String(coords.longitude),
      current_weather: "true",
      daily: "temperature_2m_max,temperature_2m_min,weathercode",
      timezone: "auto",
    }).toString();

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error("Unable to load weather details.");
    }

    const data = await response.json();
    return this.normalizeWeather(data);
  }

  normalizeWeather(data) {
    const current = data.current_weather
      ? {
          temperature: Number(data.current_weather.temperature),
          windSpeed: Number(data.current_weather.windspeed),
          weatherCode: data.current_weather.weathercode,
          time: data.current_weather.time,
        }
      : null;

    const daily = Array.isArray(data.daily?.time)
      ? data.daily.time.map((date, index) => ({
          date,
          minTemp: Number(data.daily.temperature_2m_min?.[index]),
          maxTemp: Number(data.daily.temperature_2m_max?.[index]),
          weatherCode: data.daily.weathercode?.[index] ?? null,
        }))
      : [];

    return {
      timezone: data.timezone,
      current,
      daily,
    };
  }
}

export { WeatherService };
