import { getWeatherDescription } from "../utils/utils.js";

export const weatherContainer = document.querySelector("#weather-container");

export function renderWeather (city, weather){

   weatherContainer.innerHTML = `
        <h2>${city.name}</h2>
        <p>${city.admin1 ?? "Región no disponible"}, ${city.country}</p>

        <h3>${weather.temperature_2m} °C</h3>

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