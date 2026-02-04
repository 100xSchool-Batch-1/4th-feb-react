
async function getCurrentWeather() {
    const response = await axios.get("https://api.open-meteo.com/v1/forecast?latitude=28.644800&longitude=77.216721&current_weather=true&timezone=Asia/Kolkata")
    document.getElementById("currentWeather").innerHTML = "The current weather in delhi is " + response.data.current_weather.temperature;
}

getCurrentWeather();
