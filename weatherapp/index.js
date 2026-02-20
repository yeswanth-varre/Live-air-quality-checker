const form = document.getElementById("form");
const latitudeInput = document.getElementById("latitude");
const longitudeInput = document.getElementById("longitude");
const resultContainer = document.getElementById("result");
const aqiResult = document.getElementById("aqi");
const coResult = document.getElementById("co");
const no2Result = document.getElementById("no2");
const o3Result = document.getElementById("o3");
const pm2Result = document.getElementById("pm2");
const pm10Result = document.getElementById("pm10");
const so2Result = document.getElementById("so2");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const lat = latitudeInput.value.trim();
    const lon = longitudeInput.value.trim();

    if (!lat || !lon) {
        alert("Enter latitude and longitude");
        return;
    }

    try {
        const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,sulphur_dioxide`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        const current = data.current;
        pm10Result.textContent = current.pm10 ?? "N/A";
        pm2Result.textContent = current.pm2_5 ?? "N/A";
        coResult.textContent = current.carbon_monoxide ?? "N/A";
        no2Result.textContent = current.nitrogen_dioxide ?? "N/A";
        o3Result.textContent = current.ozone ?? "N/A";
        so2Result.textContent = current.sulphur_dioxide ?? "N/A";
        aqiResult.textContent = "Calculated AQI not available";

        resultContainer.style.display = "block";

    } catch (error) {
        console.error(error);
        alert("Error fetching air quality data");
    }
});