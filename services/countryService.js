import { normalizeText } from "./formatters.js";

class CountryService {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = "https://api.countrystatecity.in/v1";
    this.countriesCache = null;
    this.citiesCache = new Map();
  }

  async getCountries() {
    if (this.countriesCache) {
      return this.countriesCache;
    }

    const response = await fetch(`${this.baseUrl}/countries`, {
      headers: { "X-CSCAPI-KEY": this.apiKey },
    });

    if (!response.ok) {
      throw new Error("Unable to load countries right now.");
    }

    const countries = await response.json();
    this.countriesCache = countries;
    return countries;
  }

  async getCountryByName(countryName) {
    const countries = await this.getCountries();
    const target = normalizeText(countryName);
    return countries.find((country) => normalizeText(country.name) === target);
  }

  async getCitiesByCountry(countryCode) {
    if (this.citiesCache.has(countryCode)) {
      return this.citiesCache.get(countryCode);
    }

    const response = await fetch(
      `${this.baseUrl}/countries/${countryCode}/cities`,
      {
        headers: { "X-CSCAPI-KEY": this.apiKey },
      }
    );

    if (!response.ok) {
      throw new Error("Unable to load cities for that country.");
    }

    const cities = await response.json();
    this.citiesCache.set(countryCode, cities);
    return cities;
  }

  findCityByName(cities, cityName) {
    const target = normalizeText(cityName);
    return cities.find((city) => normalizeText(city.name) === target);
  }

  getCoordinates(city) {
    const latitude = Number(city.latitude);
    const longitude = Number(city.longitude);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      return null;
    }

    return { latitude, longitude };
  }
}

export { CountryService };
