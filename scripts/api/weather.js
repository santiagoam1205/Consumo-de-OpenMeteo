import { WEATHER_URL } from "../config.js";

export async function getCurrentWeather(latitude,longitude,temperatureUnit){

    const parameters = new URLSearchParams({

        latitude: latitude,
        longitude: longitude,
        temperature_unit: temperatureUnit === "fahrenheit" ? "fahrenheit" : "celsius",
        current: "temperature_2m,wind_speed_10m,weather_code",
        timezone: "auto"
    });

    const response = await fetch(`${WEATHER_URL}?${parameters}`);

    if (!response.ok){
        throw new error("No fue posible obtener el clima ");
    }

    const data = await response.json();

    return data 
}