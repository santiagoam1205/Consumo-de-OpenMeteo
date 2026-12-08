import {GEOCODING_URL} from "../config.js";

export async function searchCities(cityname) {

    const parameters = new URLSearchParams({

        name: cityname,
        count: 10,
        lenguage: "es",
        format: "json"
    });

    const response = await fetch(`${GEOCODING_URL}?${parameters}`);

    if (!response.ok) {
        throw new Error("No fue posible buscar la ciudad");
    }

    const data = await response.json();

    return data.results ?? [];
    
} 