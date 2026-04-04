import { createHeader } from "./components/Header.js";
import { createSearchForm } from "./components/SearchForm.js";
import {
  createCitiesList,
  renderCities,
  setCitiesMeta,
} from "./components/CitiesList.js";
import { createStatusBanner, setStatus } from "./components/StatusBanner.js";
import {
  createWeatherPanel,
  renderCurrentWeather,
  renderEmptyState,
  renderForecast,
} from "./components/WeatherPanel.js";
import { CountryService } from "./services/countryService.js";
import { WeatherService } from "./services/weatherService.js";

class WeatherApp {
  constructor({ root, config }) {
    this.root = root;
    this.config = config;
    this.countryService = new CountryService(config.cityApiKey);
    this.weatherService = new WeatherService();
    this.country = null;
    this.cities = [];
    this.selectedCityIndex = null;
    this.elements = null;
    this.handleCountrySubmit = this.handleCountrySubmit.bind(this);
    this.handleCityClick = this.handleCityClick.bind(this);
  }

  init() {
    this.root.innerHTML = "";
    this.root.className = "app";

    const header = createHeader();
    const search = createSearchForm();
    const status = createStatusBanner();
    const citiesPanel = createCitiesList(this.handleCityClick);
    const weatherPanel = createWeatherPanel();

    this.root.append(
      header,
      search.form,
      status,
      citiesPanel.section,
      weatherPanel.section
    );

    this.elements = {
      form: search.form,
      countryInput: search.countryInput,
      submitButton: search.submitButton,
      status,
      citiesList: citiesPanel.list,
      citiesMeta: citiesPanel.meta,
      current: weatherPanel.current,
      forecast: weatherPanel.forecast,
    };

    renderCities(this.elements.citiesList, []);
    renderEmptyState(this.elements.current, this.elements.forecast);
    setStatus(this.elements.status, {
      type: "idle",
      message: "",
    });

    this.bindEvents();
  }

  bindEvents() {
    this.elements.form.addEventListener("submit", this.handleCountrySubmit);
  }

  setLoading(isLoading) {
    this.elements.countryInput.disabled = isLoading;
    this.elements.submitButton.disabled = isLoading;
    this.elements.submitButton.textContent = isLoading
      ? "Loading..."
      : "Load Cities";
  }

  setCitiesLoading(isLoading) {
    if (!this.elements?.citiesList) {
      return;
    }
    this.elements.citiesList.classList.toggle("is-loading", isLoading);
  }

  async handleCountrySubmit(event) {
    event.preventDefault();

    const countryName = this.elements.countryInput.value.trim();

    if (!countryName) {
      setStatus(this.elements.status, {
        type: "error",
        message: "Please enter a country name.",
      });
      this.cities = [];
      this.country = null;
      this.selectedCityIndex = null;
      renderCities(this.elements.citiesList, []);
      setCitiesMeta(this.elements.citiesMeta, "Load a country to see its cities.");
      renderEmptyState(this.elements.current, this.elements.forecast);
      return;
    }

    this.setLoading(true);
    this.setCitiesLoading(true);
    setStatus(this.elements.status, {
      type: "loading",
      message: `Loading cities for ${countryName}...`,
    });

    try {
      const country = await this.countryService.getCountryByName(countryName);

      if (!country) {
        throw new Error("Country not found. Please check the spelling.");
      }

      const cities = await this.countryService.getCitiesByCountry(country.iso2);
      const sortedCities = [...cities].sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      this.country = country;
      this.cities = sortedCities;
      this.selectedCityIndex = null;

      renderCities(this.elements.citiesList, this.cities);
      setCitiesMeta(
        this.elements.citiesMeta,
        `${this.cities.length} cities in ${country.name}. Select one to view weather.`
      );
      renderEmptyState(this.elements.current, this.elements.forecast);
      setStatus(this.elements.status, {
        type: "success",
        message: `Loaded ${this.cities.length} cities in ${country.name}.`,
      });
    } catch (error) {
      this.cities = [];
      this.country = null;
      this.selectedCityIndex = null;
      renderCities(this.elements.citiesList, []);
      setCitiesMeta(this.elements.citiesMeta, "Load a country to see its cities.");
      setStatus(this.elements.status, {
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
      renderEmptyState(this.elements.current, this.elements.forecast);
    } finally {
      this.setLoading(false);
      this.setCitiesLoading(false);
    }
  }

  async handleCityClick(index) {
    if (!this.cities.length || !this.country) {
      return;
    }

    const city = this.cities[index];
    if (!city) {
      return;
    }

    this.selectedCityIndex = index;
    renderCities(this.elements.citiesList, this.cities, this.selectedCityIndex);
    this.setCitiesLoading(true);

    setStatus(this.elements.status, {
      type: "loading",
      message: `Loading weather for ${city.name}, ${this.country.name}...`,
    });

    try {
      const coordinates = this.countryService.getCoordinates(city);

      if (!coordinates) {
        throw new Error("City coordinates were not available.");
      }

      const weather = await this.weatherService.getWeatherByCoords(coordinates);

      if (!weather.current) {
        throw new Error("Weather data is unavailable right now.");
      }

      renderCurrentWeather(this.elements.current, weather.current, {
        city: city.name,
        country: this.country.name,
      });
      renderForecast(this.elements.forecast, weather.daily);

      setStatus(this.elements.status, {
        type: "success",
        message: `Showing weather for ${city.name}, ${this.country.name}.`,
      });
    } catch (error) {
      setStatus(this.elements.status, {
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
      renderEmptyState(this.elements.current, this.elements.forecast);
    } finally {
      this.setCitiesLoading(false);
    }
  }
}

export { WeatherApp };
