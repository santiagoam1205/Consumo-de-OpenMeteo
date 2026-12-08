import {GEOCODING_URL,WEATHER_URL} from "./config.js"
import {searchCities} from "./api/geocoding.js";
import { getCurrentWeather } from "./api/weather.js";
import { getCityWeather } from "./services/services.js";
import { weatherContainer } from "./ui/ui.js";
import { renderWeather } from "./ui/ui.js";

async function testSearch() {
    try {
        const cities = await searchCities("Armenia");

        console.log("Ciudades encontradas:", cities);

    } catch (error) {
        console.error("Error:", error.message);
    }
}

testSearch();

async function testWeather() {
    try {
        const weather = await getCurrentWeather(4.5339, -75.6811);

        console.log("Clima actual:", weather.current);

    } catch (error) {
        console.error("Error al consultar el clima:", error.message);
    }
}

testWeather();

async function testCityWeather() {
    try {
        const cities = await searchCities("Armenia");

        const selectedCity = cities[0];

        const result = await getCityWeather(selectedCity);

        console.log("Resultado completo:", result);

        renderWeather(result.city, result.weather.current);

    } catch (error) {
        console.error("Error:", error.message);
    }
}

testCityWeather();

console.log("Elemento recibido desde ui.js:", weatherContainer);

console.log("Dashboard de Clima iniciado correctamente");

console.log("API de geocodificación:", GEOCODING_URL);
console.log("API del clima:", WEATHER_URL);

