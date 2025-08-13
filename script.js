// ===== CHAVE DA API =====
const apiKey = "b3f8141209c14678889213747250808"; // Substitua pela sua chave da WeatherAPI

// ===== SELEÇÃO DE ELEMENTOS =====
const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");

const cityNameEl = document.querySelector("#city-name");
const localTimeEl = document.querySelector("#local-time");
const tempEl = document.querySelector("#temperature");
const conditionEl = document.querySelector("#condition");
const feelsLikeEl = document.querySelector("#feels-like");
const humidityEl = document.querySelector("#humidity");
const windSpeedEl = document.querySelector("#wind-speed");
const pressureEl = document.querySelector("#pressure");
const visibilityEl = document.querySelector("#visibility");
const uvIndexEl = document.querySelector("#uv-index");
const weatherIconEl = document.querySelector("#weather-icon");

const weatherContainer = document.querySelector("#weather-result");
const errorMessageContainer = document.querySelector("#error-message");

// ===== FUNÇÃO PARA BUSCAR OS DADOS =====
async function getWeatherData(city) {
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no&lang=pt`;
    const res = await fetch(url);
    return await res.json();
}

// ===== FUNÇÃO PARA MOSTRAR ERRO =====
function showError() {
    errorMessageContainer.classList.remove("hidden");
}

// ===== FUNÇÃO PARA ESCONDER INFORMAÇÕES =====
function hideInfo() {
    weatherContainer.classList.add("hidden");
    errorMessageContainer.classList.add("hidden");
}

// ===== FUNÇÃO PARA EXIBIR DADOS =====
async function showWeather(city) {
    hideInfo();

    const data = await getWeatherData(city);

    if (data.error) {
        showError();
        return;
    }

    cityNameEl.innerText = `${data.location.name}, ${data.location.country}`;
    localTimeEl.innerText = data.location.localtime;
    tempEl.innerText = `${parseInt(data.current.temp_c)}°C`;
    conditionEl.innerText = data.current.condition.text;
    weatherIconEl.setAttribute("src", `https:${data.current.condition.icon}`);
    feelsLikeEl.innerText = `${data.current.feelslike_c}°C`;
    humidityEl.innerText = `${data.current.humidity}%`;
    windSpeedEl.innerText = `${data.current.wind_kph} km/h`;
    pressureEl.innerText = `${data.current.pressure_mb} mb`;
    visibilityEl.innerText = `${data.current.vis_km} km`;
    uvIndexEl.innerText = data.current.uv;

    weatherContainer.classList.remove("hidden");
}

// ===== EVENTOS =====
searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        showWeather(city);
    } else {
        showError();
    }
});

cityInput.addEventListener("keyup", (e) => {
    if (e.code === "Enter") {
        const city = e.target.value.trim();
        if (city) {
            showWeather(city);
        } else {
            showError();
        }
    }
});

// Carrega automaticamente Arapiraca ao abrir
window.addEventListener("DOMContentLoaded", () => {
    cityInput.value = "Arapiraca";
    showWeather("Arapiraca");
});
