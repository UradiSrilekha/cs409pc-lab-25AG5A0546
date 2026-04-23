function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const resultDiv = document.getElementById("result");

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    // Static output (as per your image)
    if (city.toLowerCase() === "hyderabad") {
        resultDiv.innerHTML = `
            <h3>City: Hyderabad</h3>
            <p>Temperature: 26.61 °C</p>
            <p>Condition: clear sky</p>
        `;
    } else {
        resultDiv.innerHTML = `
            <h3>City: ${city}</h3>
            <p>Temperature: 28 °C</p>
            <p>Condition: clear sky</p>
        `;
    }
}