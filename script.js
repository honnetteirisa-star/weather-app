const apiKey = "9cff66817a49750d36261ab4d35bfc90";

// Search by city
function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) return;

  document.getElementById("loading").innerText = "Loading...";
  document.getElementById("error").innerText = "";
  document.getElementById("weatherBox").classList.add("hidden");

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("loading").innerText = "";
      displayWeather(data);
      localStorage.setItem("lastCity", city);
    })
    .catch(() => {
      document.getElementById("loading").innerText = "";
      document.getElementById("error").innerText = "Something went wrong!";
    });
}

// Show weather
function displayWeather(data) {
  if (data.cod !== 200) {
    document.getElementById("error").innerText = "Location not found!";
    return;
  }

  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temp").innerText = "🌡 Temp: " + data.main.temp + "°C";
  document.getElementById("condition").innerText = "☁ " + data.weather[0].description;
  document.getElementById("humidity").innerText = "💧 Humidity: " + data.main.humidity + "%";
  document.getElementById("wind").innerText = "🌬 Wind: " + data.wind.speed + " m/s";
  document.getElementById("feels").innerText = "🤒 Feels like: " + data.main.feels_like + "°C";

  document.getElementById("weatherBox").classList.remove("hidden");
}

// Use current location
function getLocation() {
  navigator.geolocation.getCurrentPosition(position => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    document.getElementById("loading").innerText = "Loading...";

    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
      .then(res => res.json())
      .then(data => {
        document.getElementById("loading").innerText = "";
        displayWeather(data);
      });
  });
}

// Load last city
window.onload = function () {
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    document.getElementById("cityInput").value = lastCity;
    getWeather();
  }
};