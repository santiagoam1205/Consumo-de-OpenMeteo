export function getWeatherDescription(code) {

    const weatherCodes = {
        0: "Cielo despejado",
        1: "Mayormente despejado",
        2: "Parcialmente nublado",
        3: "Nublado",
        45: "Niebla",
        48: "Niebla",
        51: "Llovizna (ligera, moderada, intensa)",
        53: "Llovizna (ligera, moderada, intensa)",
        55: "Llovizna (ligera, moderada, intensa)",
        56: "Llovizna helada (ligera, intensa)",
        57: "Llovizna helada (ligera, intensa)",
        61: "Lluvia (ligera, moderada, fuerte)",
        63: "Lluvia (ligera, moderada, fuerte)",
        65: "Lluvia (ligera, moderada, fuerte)",
        66: "Lluvia helada (ligera, fuerte)",
        67: "Lluvia helada (ligera, fuerte)",
        71: "Nevada (ligera, moderada, fuerte)",
        73: "Nevada (ligera, moderada, fuerte)",
        75: "Nevada (ligera, moderada, fuerte)",
        77: "Granos de nieve",
        80: "Chubascos (ligeros, moderados, violentos)",
        81: "Chubascos (ligeros, moderados, violentos)",
        82: "Chubascos (ligeros, moderados, violentos)",
        85: "Chubascos de nieve (ligeros, fuertes)",
        86: "Chubascos de nieve (ligeros, fuertes)",
        95: "Tormenta eléctrica",
        96: "Tormenta eléctrica con granizo (ligero, fuerte)",
        99: "Tormenta eléctrica con granizo (ligero, fuerte)"
    };

    return weatherCodes[code] ?? "Estado del clima desconocido";
}

export function getSearchHistory(){
    try {
      const history = localStorage.getItem("weather-history");

        return history ? JSON.parse(history) : [];

    } catch (error) {
        console.error("Error al recuperar el historial:", error);
        return [];
    }
}

export function saveSearchHistory(city) {
    try {
        let history = getSearchHistory();

        history = history.filter(item => item.id !== city.id);

        history.unshift(city);

        history = history.slice(0, 5);

        localStorage.setItem("weather-history", JSON.stringify(history));

    } catch (error) {
        console.error("Error al guardar el historial:", error);
    }
}

export function removeSearchHistory(cityId) {
    try {
        let history = getSearchHistory();

        history = history.filter(city => city.id !== cityId);

        localStorage.setItem("weather-history", JSON.stringify(history));

    } catch (error) {
        console.error("Error al eliminar del historial:", error);
    }
}

export function getTemperatureUnit() {
    return localStorage.getItem("temperature-unit") || "celsius";
}

export function saveTemperatureUnit(unit) {
    localStorage.setItem("temperature-unit", unit);
}

