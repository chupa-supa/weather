const button_search = document.querySelector('.search_weather');

const city_name = document.querySelector('.city_name');

const results = document.querySelector('.results');

const API = '2da53eb120dbcd3cd4bffe4116fcd531';

button_search.addEventListener('click', GetWeather);

async function GetWeather (){

  // взять имя города
  const search_city = city_name.value;

  if (!search_city.trim()) {
   results.innerHTML = '<p>Please enter a city</p>';
  return};

  try {
  const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${search_city}&appid=${API}&units=metric`);

  const weather_results = await response.json();

  results.style.animation = 'none';
  results.offsetHeight; // принудительно перерисовывает элемент
  results.style.animation = 'fadeIn 0.4s ease';
  
  results.innerHTML = `
  <span class="temp">${Math.round(weather_results.main.temp)}°C</span>
  <h3>${weather_results.name}</h3>
  <p>Weather: ${weather_results.weather[0].description}</p>
  <hr style="border-color: #0f3460; margin: 10px 0;">
  <div class="weather-details">
  <p>💨 ${weather_results.wind.speed} m/s</p>
  <p>💧 ${weather_results.main.humidity}%</p>
  </div>
  `;} catch (error) {
        console.error('Error:', error);
        document.querySelector('.results').innerHTML = '<p>Error</p>';

  }
}


city_name.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') GetWeather();
});