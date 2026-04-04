import { createElement } from "../services/dom.js";

const createHeader = () => {
  const header = createElement("header", { className: "app-header" });
  const badge = createElement("span", {
    className: "eyebrow",
    text: "Weather IT",
  });
  const title = createElement("h1", {
    text: "Plan the day with confidence.",
  });
  const description = createElement("p", {
    className: "subhead",
    text: "Choose a country, then tap a city to see current conditions and a 5-day outlook.",
  });

  header.append(badge, title, description);
  return header;
};

export { createHeader };
