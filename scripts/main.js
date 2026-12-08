import {GEOCODING_URL,WEATHER_URL} from "./config.js"
import {searchCities} from "./api/geocoding.js";

async function testSearch() {
    try {
        const cities = await searchCities("Armenia");

        console.log("Ciudades encontradas:", cities);

    } catch (error) {
        console.error("Error:", error.message);
    }
}

testSearch();

console.log("Dashboard de Clima iniciado correctamente");

console.log("API de geocodificación:", GEOCODING_URL);
console.log("API del clima:", WEATHER_URL);

