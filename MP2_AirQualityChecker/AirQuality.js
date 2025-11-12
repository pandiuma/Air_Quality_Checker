const checkBtn = document.getElementById("checkBtn");
const citySelect = document.getElementById("citySelect");
const resultDiv = document.getElementById("result");
const fakeAPI = "https://mocki.io/v1/7f8e1c9a-1454-4a62-a9e2-51e8ad8d5e4a";

async function fetchAirQuality(city) {
  try {
    resultDiv.innerHTML = "⏳ Fetching air quality data...";

    // Simulated fetch
    const response = await fetch(fakeAPI);
    const data = await response.json();

    // Find data for selected city
    const cityData = data[city];
    if (!cityData) {
      resultDiv.innerHTML = "❌ Data not available for this city.";
      return;
    }
     const { aqi, pm25, pm10, advice } = cityData;
    const aqiClass = aqi <= 50 ? "good" : aqi <= 100 ? "moderate" : "unhealthy";

    resultDiv.innerHTML = `
      <p><strong>City:</strong> ${city}</p>
      <p class="aqi-value ${aqiClass}">AQI: ${aqi}</p>
      <p>PM2.5: ${pm25} µg/m³</p>
      <p>PM10: ${pm10} µg/m³</p>
      <p><strong>Health Advice:</strong> ${advice}</p>
    `;
    } catch (error) {
    resultDiv.innerHTML = "Unable to fetch air quality data.";
    console.error(error);
  }
}

checkBtn.addEventListener("click", () => {
  const city = citySelect.value;
  if (!city) {
    resultDiv.innerHTML = " Please select a city first.";
    return;
  }
  fetchAirQuality(city);
});