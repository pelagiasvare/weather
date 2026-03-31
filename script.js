const apiKey = "b5ece722732aac933799259530e9df2f";
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const messageEl = document.getElementById("message");
const cityNameEl = document.getElementById("cityName");
const localTimeEl = document.getElementById("localTime");
const temperatureEl = document.getElementById("temperature");
const descriptionEl = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");

function showMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.style.color = isError ? "#f87171" : "rgba(248, 250, 252, 0.8)";
}

function formatLocalTime(timezoneSeconds) {
  const date = new Date(Date.now() + timezoneSeconds * 1000);
  return date.toLocaleString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function updateDisplay(data) {
  const temperatureC = Math.round(data.main.temp - 273.15);
  const description = data.weather[0].description;
  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
  localTimeEl.textContent = formatLocalTime(data.timezone);
  temperatureEl.textContent = `${temperatureC}°C`;
  descriptionEl.textContent = description;

  weatherIcon.src = iconUrl;
  weatherIcon.alt = description;
  weatherIcon.classList.remove("hidden");
}

function clearDisplay() {
  cityNameEl.textContent = "Search a city";
  localTimeEl.textContent = "--";
  temperatureEl.textContent = "--°C";
  descriptionEl.textContent = "Enter a city and hit search";
  weatherIcon.src = "";
  weatherIcon.alt = "";
  weatherIcon.classList.add("hidden");
}

async function fetchWeather(city) {
  clearDisplay();

  if (!city) {
    showMessage("Please provide a city name.", true);
    return;
  }

  showMessage("Loading weather data...");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}`
    );

    if (!response.ok) {
      throw new Error("City not found or unable to fetch data.");
    }

    const data = await response.json();
    if (data.cod !== 200) {
      throw new Error(data.message || "Weather data unavailable.");
    }

    updateDisplay(data);
    showMessage("Live weather loaded.");
  } catch (error) {
    showMessage(error.message || "Unable to load weather.", true);
  }
}

function handleSearch() {
  const city = cityInput.value.trim();
  fetchWeather(city);
}

searchBtn.addEventListener("click", handleSearch);
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});
