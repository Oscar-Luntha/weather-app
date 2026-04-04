const normalizeText = (value = "") => value.trim().toLowerCase();

const formatTemperature = (value) => {
  if (!Number.isFinite(value)) {
    return "--";
  }
  return `${Math.round(value)} C`;
};

const formatWind = (value) => {
  if (!Number.isFinite(value)) {
    return "--";
  }
  return `${Math.round(value)} km/h`;
};

const formatDate = (value) => {
  if (!value) {
    return "--";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

const formatTime = (value) => {
  if (!value) {
    return "--";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
};

export { normalizeText, formatTemperature, formatWind, formatDate, formatTime };
