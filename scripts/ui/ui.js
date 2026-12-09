import { getWeatherDescription } from "../utils/utils.js";

export const weatherContainer = document.querySelector("#weather-container");

export function renderWeather(city, weather, temperatureUnit) {

   weatherContainer.innerHTML = `
        <h2>${city.name}</h2>
        <p>${city.admin1 ?? "Región no disponible"}, ${city.country}</p>

        <h3>${weather.temperature_2m} °${temperatureUnit === "fahrenheit" ? "F" : "C"}</h3>

        <p>Viento: ${weather.wind_speed_10m} km/h</p>

        <p>${getWeatherDescription(weather.weather_code)}</p>

        <p>Hora de medición: ${weather.time}</p>

        <p>Población: ${
            city.population
                ? city.population.toLocaleString("es-CO")
                : "No disponible"
        }</p>

        <p>Elevación: ${
            city.elevation ?? "No disponible"
        } m</p>
    `;
}

export function  renderCityResults(cities) {

    const resultsContainer = document.querySelector("#city-results");

    resultsContainer.innerHTML = "";

    cities.forEach((city, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("city-option");
        button.dataset.index = index;

        button.textContent = `${city.name}, ${city.admin1 ?? "Región no disponible"}, ${city.country}`;

        resultsContainer.appendChild(button);
    });
}

export function renderSearchHistory(history) {
    const historyContainer = document.querySelector("#history-container");

    historyContainer.innerHTML = "";

    history.forEach(city => {
        const historyItem = document.createElement("div");
        historyItem.classList.add("history-item");

        const cityName = document.createElement("span");

        cityName.textContent = `${city.name}, ${city.country}`;

        const selectButton = document.createElement("button");
        selectButton.textContent = "Consultar";
        selectButton.classList.add("history-select");
        selectButton.dataset.id = city.id;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Eliminar";
        deleteButton.classList.add("history-delete");
        deleteButton.dataset.id = city.id;

        historyItem.append(cityName, selectButton, deleteButton);

        historyContainer.appendChild(historyItem);
    });
}