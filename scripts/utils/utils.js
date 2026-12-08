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