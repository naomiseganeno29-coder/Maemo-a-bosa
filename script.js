function weather(response){
  let temperatureElement = document.querySelector("#number");
  let temperature = response.data.temperature.current;
  let h1 = document.querySelector ("h1");
  let timeElement = document.querySelector("#time");
  let descriptionElement = document.querySelector("#description");
  let humidityElement = document.querySelector("#Humidity");
  let windElement = document.querySelector("#speed");
  let iconElement = document.querySelector("#icon");
  let date = new Date(response.data.time * 1000);
  
  
  
  
 
 h1.innerHTML = response.data.city;
 timeElement.innerHTML = formatDate(date);
 descriptionElement.innerHTML = response.data.condition.description;
temperatureElement.innerHTML = Math.round(temperature);
humidityElement.innerHTML =`${response.data.temperature.humidity}%`;
windElement.innerHTML =`${response.data.wind.speed}km/h`;
iconElement.innerHTML = `<img src="${response.data.condition.icon_url}" class="degree-emoji"/>`;

 
 getForecast(response.data.city);
}

function searchCity(city) {
  let apiKey = "b420aaba7a6e2993te7fe21e7fc6oeff";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}`;
  axios.get(apiUrl).then(weather);
}
function getForecast(city){
  let apiKey = "b420aaba7a6e2993te7fe21e7fc6oeff";
  let apiUrl = `https://api.shecodes.io/weather/v1/forecast?query=${city}&key=${apiKey}`;
  axios.get(apiUrl).then(showForecast);
  
  
}
function formatDay(timestamp){
   let date = new Date(timestamp * 1000);
   let days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
   return days[date.getDay()];
  }


function showForecast(response){

console.log(response.data.daily);


let forecastHtml = "";



response.data.daily.forEach(function (day, index) {
  if (index < 5){
forecastHtml = 
forecastHtml + 
`
<div class="forecast-day">
          <div class="forecast-date">${formatDay(day.time)}</div>
          <div >
          <img src="${day.condition.icon_url}"class="forecast-icon />
          </div>
          <div class="forecast-temperatures">
            <span class="forecast-temperature">
              <strong>${Math.round(day.temperature.maximum)}°</strong>
            </span>
            <span class="forecast-temperature">${Math.round(day.temperature.minimum)}°</span>
          </div>
          </div>
`; 
}
});
  let forecast = document.querySelector("#forecast");
  forecast.innerHTML = forecastHtml;
}







function city(event) {
event.preventDefault();
let search = document.querySelector("#search-city");



 let date = document.querySelector(".date");
  let currentDate = new Date();
  date.innerHTML = formatDate(currentDate);
  searchCity(search.value);
}
let form = document.querySelector("#form");
form.addEventListener("submit", city);

function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let day = days[date.getDay()];
  if (minutes < 10) {
    minutes = `0${minutes}`;
  }
  if (hours < 10) {
    hours = `0${hours}`;
  }
  return `${day} ${hours}:${minutes}`;
}

searchCity("Rustenburg");
