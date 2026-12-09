import { getCurrentWeather } from "../api/weather.js";

export async function getCityWeather(city,temperatureUnit){

    const weather = await getCurrentWeather(

        city.latitude,
        city.longitude,
        temperatureUnit
    );

    return{

        city,weather 

    };
}