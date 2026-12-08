import { getCurrentWeather } from "../api/weather.js";

export async function getCityWeather(city){

    const weather = await getCurrentWeather(

        city.latitude,
        city.longitude
    );

    return{

        city,weather 

    };
}