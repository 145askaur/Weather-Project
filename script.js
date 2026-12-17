async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        document.getElementById("error").innerText =
            "Please enter a city name!";
        return;
    }

    document.getElementById("error").innerText = "Loading...";

    try {
        // Get city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const place = geoData.results[0];

        // Get current weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
        );

        const data = await weatherResponse.json();
        const current = data.current;

        document.getElementById("cityName").innerText =
            place.name;

        document.getElementById("temp").innerText =
            current.temperature_2m + "°C";

        document.getElementById("humidity").innerText =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").innerText =
            current.wind_speed_10m + " km/h";

        const code = current.weather_code;

        let condition = "Cloudy";
        let icon = "☁️";

        if (code === 0) {
            condition = "Clear Sky";
            icon = "☀️";
        } else if ([1, 2].includes(code)) {
            condition = "Partly Cloudy";
            icon = "🌤️";
        } else if (code === 3) {
            condition = "Overcast";
            icon = "☁️";
        } else if ([45, 48].includes(code)) {
            condition = "Foggy";
            icon = "🌫️";
        } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
            condition = "Rainy";
            icon = "🌧️";
        } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
            condition = "Snowy";
            icon = "❄️";
        } else if ([95, 96, 99].includes(code)) {
            condition = "Thunderstorm";
            icon = "⛈️";
        }

        document.getElementById("condition").innerText =
            condition;

        document.getElementById("icon").innerText = icon;

        document.getElementById("error").innerText = "";

    } catch (error) {
        document.getElementById("error").innerText =
            error.message || "Unable to get weather data!";
    }
}