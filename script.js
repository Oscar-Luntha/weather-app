import { WeatherApp } from "./app.js";

const cityAPIKEY = "10c85a0067b20535fdd26129ee2aaf89aba2259ad4264e55249b33e4cd82d9e9";

const root = document.querySelector("#app");

if (root) {
  const app = new WeatherApp({
    root,
    config: {
      cityApiKey: cityAPIKEY,
    },
  });

  app.init();
}
