import { createElement, clearElement } from "../services/dom.js";

const createStatusBanner = () => {
  const banner = createElement("div", { className: "status-banner is-idle" });
  return banner;
};

const setStatus = (banner, status) => {
  if (!banner) {
    return;
  }

  const { type = "idle", message = "" } = status;

  clearElement(banner);
  banner.className = `status-banner is-${type}`;

  if (!message) {
    banner.classList.add("hidden");
    return;
  }

  banner.classList.remove("hidden");
  banner.append(
    createElement("span", {
      className: "status-text",
      text: message,
    })
  );
};

export { createStatusBanner, setStatus };
