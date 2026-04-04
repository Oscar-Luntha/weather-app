import { createElement, clearElement } from "../services/dom.js";

const createCitiesList = (onSelect) => {
  const section = createElement("section", { className: "cities-panel" });
  const header = createElement("div", { className: "cities-header" });
  const title = createElement("h2", { text: "Cities" });
  const meta = createElement("p", {
    className: "muted",
    text: "Load a country to see its cities.",
  });
  const list = createElement("div", { className: "cities-list" });

  header.append(title, meta);
  section.append(header, list);

  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-index]");
    if (!button) {
      return;
    }

    const index = Number(button.dataset.index);
    if (Number.isNaN(index)) {
      return;
    }

    if (typeof onSelect === "function") {
      onSelect(index);
    }
  });

  return { section, list, meta };
};

const renderCities = (list, cities, selectedIndex = null) => {
  clearElement(list);

  if (!cities.length) {
    list.append(
      createElement("div", {
        className: "empty-state",
        text: "No cities loaded yet.",
      })
    );
    return;
  }

  cities.forEach((city, index) => {
    const isActive = selectedIndex === index;
    const button = createElement("button", {
      className: `city-button${isActive ? " is-active" : ""}`,
      text: city.name,
      attributes: {
        type: "button",
        "data-index": String(index),
      },
    });

    list.append(button);
  });
};

const setCitiesMeta = (meta, message) => {
  if (meta) {
    meta.textContent = message;
  }
};

export { createCitiesList, renderCities, setCitiesMeta };
