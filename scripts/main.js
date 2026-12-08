import { searchCities } from "./api/geocoding.js";
import { renderCityResults } from "./ui/ui.js";


const searchForm = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-button");
const statusElement = document.querySelector("#status");

let cities = [];

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const cityName = cityInput.value.trim();

    if (cityName.length < 2) {
        statusElement.textContent = "Escribe al menos 2 caracteres.";
        return;
    }

    try {
        searchButton.disabled = true;
        statusElement.textContent = "Buscando ciudad...";

        cities = await searchCities(cityName);

        if (cities.length === 0) {
            statusElement.textContent = "No se encontraron ciudades.";
            renderCityResults([]);
            return;
        }

        statusElement.textContent = "Selecciona una ciudad:";
        renderCityResults(cities);

    } catch (error) {
        statusElement.textContent = "No fue posible buscar la ciudad.";
        console.error(error);

    } finally {
        searchButton.disabled = false;
    }
});