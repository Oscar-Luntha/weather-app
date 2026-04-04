import { createElement, clearElement } from "../services/dom.js";
import {
  formatDate,
  formatTemperature,
  formatTime,
  formatWind,
} from "../services/formatters.js";

const createWeatherPanel = () => {
  const section = createElement("section", { className: "weather-panel" });
  const current = createElement("div", { className: "current-card" });
  const forecast = createElement("div", { className: "forecast-grid" });

  section.append(current, forecast);

  return { section, current, forecast };
};

const renderEmptyState = (currentContainer, forecastContainer) => {
  clearElement(currentContainer);
  clearElement(forecastContainer);

  const empty = createElement("div", { className: "empty-state" });
  empty.append(
    createElement("h3", { text: "Ready when you are." }),
    createElement("p", {
      text: "Pick a city from the list to see the weather update.",
    })
  );

  currentContainer.append(empty);
};

const renderCurrentWeather = (container, data, location) => {
  clearElement(container);

  const header = createElement("div", { className: "current-header" });
  const title = createElement("h2", {
    text: `${location.city}, ${location.country}`,
  });
  const updated = createElement("p", {
    className: "muted",
    text: data?.time ? `Updated ${formatTime(data.time)}` : "Current conditions",
  });
  header.append(title, updated);

  const temperature = createElement("div", {
    className: "current-temp",
    text: formatTemperature(data?.temperature),
  });

  const meta = createElement("div", { className: "current-meta" });
  meta.append(
    createElement("span", {
      className: "meta-item",
      text: `Wind ${formatWind(data?.windSpeed)}`,
    }),
    createElement("span", {
      className: "meta-item",
      text:
        data?.weatherCode !== null && data?.weatherCode !== undefined
          ? `Code ${data.weatherCode}`
          : "Conditions",
    })
  );

  container.append(header, temperature, meta);
};

const renderForecast = (container, daily) => {
  clearElement(container);

  if (!daily.length) {
    container.append(
      createElement("div", {
        className: "empty-state",
        text: "No forecast data yet.",
      })
    );
    return;
  }

  daily.slice(0, 5).forEach((day) => {
    const card = createElement("div", { className: "forecast-card" });
    card.append(
      createElement("p", { className: "forecast-date", text: formatDate(day.date) }),
      createElement("p", {
        className: "forecast-temp",
        text: `${formatTemperature(day.maxTemp)} / ${formatTemperature(
          day.minTemp
        )}`,
      }),
      createElement("p", {
        className: "muted",
        text:
          day.weatherCode !== null && day.weatherCode !== undefined
            ? `Code ${day.weatherCode}`
            : "Conditions",
      })
    );
    container.append(card);
  });
};

export { createWeatherPanel, renderCurrentWeather, renderForecast, renderEmptyState };
