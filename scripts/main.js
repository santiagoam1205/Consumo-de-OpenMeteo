import { renderCityResults, renderWeather, renderSearchHistory, } from "./ui/ui.js";
import { saveSearchHistory, removeSearchHistory, getSearchHistory, 
    getTemperatureUnit, saveTemperatureUnit } from "./utils/utils.js";
import { getCityWeather } from "./services/services.js";
import { searchCities } from "./api/geocoding.js";



const searchForm = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const historyContainer = document.querySelector("#history-container");
const searchButton = document.querySelector("#search-button");
const celsiusButton = document.querySelector("#celsius-button");
const fahrenheitButton = document.querySelector("#fahrenheit-button");
const statusElement = document.querySelector("#status");
const cityResults = document.querySelector("#city-results");

let cities = [];
let temperatureUnit = getTemperatureUnit();
let selectedCity = null;

async function changeTemperatureUnit(unit) {
    temperatureUnit = unit;
    saveTemperatureUnit(temperatureUnit);

    if (!selectedCity) {
        return;
    }

    try {
        statusElement.textContent = "Actualizando temperatura...";

        const result = await getCityWeather(selectedCity, temperatureUnit);

        renderWeather(
            result.city,
            result.weather.current,
            temperatureUnit
        );

        statusElement.textContent = "";

    } catch (error) {
        statusElement.textContent = "No fue posible actualizar la temperatura.";
        console.error(error);
    }
}

celsiusButton.addEventListener("click", () => {
    changeTemperatureUnit("celsius");
});

fahrenheitButton.addEventListener("click", () => {
    changeTemperatureUnit("fahrenheit");
});
renderSearchHistory(getSearchHistory());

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

cityResults.addEventListener("click", async (event) => {

    const selectedButton = event.target.closest(".city-option");

    if (!selectedButton) return;

    const index = Number(selectedButton.dataset.index);

    selectedCity = cities[index];

    try {
        statusElement.textContent = "Cargando información del clima...";

        const result = await getCityWeather(selectedCity, temperatureUnit);

         saveSearchHistory(selectedCity);
         renderSearchHistory(getSearchHistory());

         renderWeather(result.city, result.weather.current, temperatureUnit);

        statusElement.textContent = "";

    } catch (error) {
        statusElement.textContent = "No fue posible obtener el clima.";
        console.error(error);
    }
});

historyContainer.addEventListener("click", async (event) => {
    const selectButton = event.target.closest(".history-select");
    const deleteButton = event.target.closest(".history-delete");

    if (deleteButton) {
    const cityId = Number(deleteButton.dataset.id);

    removeSearchHistory(cityId);

    renderSearchHistory(getSearchHistory());

    return;
 }

 if (!selectButton) return;

 const cityId = Number(selectButton.dataset.id);

  selectedCity = getSearchHistory().find(
     city => city.id === cityId
  );

 if (!selectedCity) return;

    try {
    statusElement.textContent = "Cargando información del clima...";

    const result = await getCityWeather(selectedCity, temperatureUnit);

    saveSearchHistory(selectedCity);
    renderSearchHistory(getSearchHistory());

    renderWeather(result.city, result.weather.current, temperatureUnit);

    statusElement.textContent = "";
   } catch (error) {
    statusElement.textContent = "No fue posible obtener el clima.";
    console.error(error);
   }

});