// const userTab = document.querySelector("[data-userWeather]");
// const searchTab = document.querySelector("[data-searchWeather]");
// const userContainer = document.querySelector(".weather-container");

// const userInfoContainer = document.querySelector(".user-info-container");
// const grantAccessContainer = document.querySelector(".grant-location-container");
// const searchForm = document.querySelector("[data-searchForm]");
// const searchInp = document.querySelector("[data-searchInput]");
// const loadingScreen = document.querySelector(".loading-container")

// const API_KEY = "cb2b95930b907aca9a3cc1915b50822d";
// let currentTab = userTab;
// currentTab.classList.add("current-tab")
// getfromSessionStorage();

// function switchTab(clickedTab){
//     if (clickedTab != currentTab) {
//         currentTab.classList.remove("current-tab")
//         currentTab = clickedTab;
//         currentTab.classList.add("current-tab")

//         if (!searchForm.classList.contains("active")) {
//             userInfoContainer.classList.remove("active");
//             grantAccessContainer.classList.remove("active");

//             searchForm.classList.add("active");
//         }
//         else{
//             searchForm.classList.remove("active");
//             userInfoContainer.classList.remove("active");
//             getfromSessionStorage();
//         }
//     }
// }

// userTab.addEventListener("click",()=>{
//     switchTab(userTab)
// })

// searchTab.addEventListener("click",()=>{
//     switchTab(searchTab)
// })

// function getfromSessionStorage() {
//   const localCoordinates = sessionStorage.getItem("user-coordinates");
//   if (!localCoordinates) {
//     grantAccessContainer.classList.add("active");
//   } else {
//     const coordinates = JSON.parse(localCoordinates);
//     fetchUserWeatherInfo(coordinates);
//   }
// }

// async function fetchUserWeatherInfo(coordinates){
//     const {lat, lon} = coordinates;
//     grantAccessContainer.classList.remove("active");
//     loadingScreen.classList.add("active");

//     try {
//         const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
//         const data = await response.json();

//         loadingScreen.classList.remove("active");
//         userInfoContainer.classList.add("active");

//         renderWeatherInfo(data)

//     } catch (error) {
//         loadingScreen.classList.remove("active");
//         console.log(error);
//     }
// }

// function renderWeatherInfo(weatherInfo){
//     const cityName = document.querySelector("[data-cityName]");
//     const countryIcon = document.querySelector("[data-countryIcon]");
//     const weatherDesc = document.querySelector("[data-weatherDesc]");
//     const weatherIcon = document.querySelector("[data-weatherIcon]");
//     const temp = document.querySelector("[data-temp]");
//     const windspeed = document.querySelector("[data-windspeed]");
//     const humidity = document.querySelector("[data-humidity]");
//     const cloudiness = document.querySelector("[data-cloudiness]");

//     cityName.innerText = weatherInfo?.name;
//     countryIcon.src = `https://flagcdn.com/144x108/${weatherInfo?.sys?.country.toLowerCase()}.png`;
//     weatherDesc.innerText = weatherInfo?.weather?.[0]?.description;
//     weatherIcon.src = `https://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`;
//     temp.innerText = weatherInfo?.main?.temp;
//     windspeed.innerText = weatherInfo?.wind?.speed;
//     humidity.innerText = weatherInfo?.main?.humidity;
//     cloudiness.innerText = weatherInfo?.clouds?.all;
// }

// function getLocation(){
//     if (navigator.geolocation) {
//         navigator.geolocation.getCurrentPosition(showPosition);
//     } else{
//         alert("Your Browser Doesn't support Geolocation")
//     }
// }

// function showPosition(position) {
//     const userCoordinates = {
//         lat : position.coords.latitude,
//         lon : position.coords.longitude,
//     }

//     sessionStorage.setItem("user-coordinates",JSON.stringify(userCoordinates));
//     fetchUserWeatherInfo(userCoordinates);
// }

// const grantAccessbtn = document.querySelector("[data-grantAccess]");
// grantAccessbtn.addEventListener("click",getLocation);

// const searchInput = document.querySelector("[data-searchInput]");
// searchForm.addEventListener("submit", (e)=>{
//     e.preventDefault();
//     let cityName = searchInput.value;
//     if(cityName===""){
//         return
//     }else{
//         fetchSearchWeatherInfo(cityName);
//     }
// })

// async function fetchSearchWeatherInfo(cityName) {
//     loadingScreen.classList.add("active");
//     userInfoContainer.classList.remove("active");
//     grantAccessContainer.classList.remove("active");

//     try {
//         const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}`);
//         const data = await response.json();

//         loadingScreen.classList.remove("active");
//         userInfoContainer.classList.add("active");

//         renderWeatherInfo(data)

//     } catch (error) {
//         loadingScreen.classList.remove("active");
//         console.log(error);
//     }
// }


const userTab = document.querySelector("[data-userWeather]");
const searchTab = document.querySelector("[data-searchWeather]");
const userContainer = document.querySelector(".weather-container");

const userInfoContainer = document.querySelector(".user-info-container");
const grantAccessContainer = document.querySelector(".grant-location-container");
const searchForm = document.querySelector("[data-searchForm]");
const searchInp = document.querySelector("[data-searchInput]");
const loadingScreen = document.querySelector(".loading-container");

const API_KEY = "cb2b95930b907aca9a3cc1915b50822d"; // ⚠️ avoid exposing real API key in public
let currentTab = userTab;

// default tab highlight
currentTab.classList.add("current-tab");
getfromSessionStorage();

function switchTab(clickedTab){
    if (clickedTab != currentTab) {
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");

        if (!searchForm.classList.contains("active")) {
            // switching to search tab
            userInfoContainer.classList.remove("active");
            grantAccessContainer.classList.remove("active");
            searchForm.classList.add("active");
        }
        else{
            // switching back to user tab
            searchForm.classList.remove("active");
            userInfoContainer.classList.remove("active");
            getfromSessionStorage();
        }
    }
}

// tab click handlers
userTab.addEventListener("click",()=>{
    switchTab(userTab);
});

searchTab.addEventListener("click",()=>{
    switchTab(searchTab);
});

// check session storage for saved coordinates
function getfromSessionStorage() {
  const localCoordinates = sessionStorage.getItem("user-coordinates");

  if (!localCoordinates) {
    // no coordinates → ask for location
    grantAccessContainer.classList.add("active");
  } else {
    // parse string → object
    const coordinates = JSON.parse(localCoordinates);
    fetchUserWeatherInfo(coordinates);
  }
}

// fetch weather using coordinates
async function fetchUserWeatherInfo(coordinates){
    const {lat, lon} = coordinates;

    grantAccessContainer.classList.remove("active");
    loadingScreen.classList.add("active");

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`
        );

        const data = await response.json();

        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");

        renderWeatherInfo(data);

    } catch (error) {
        loadingScreen.classList.remove("active");
        console.log(error);
    }
}

// render weather data on UI
function renderWeatherInfo(weatherInfo){
    const cityName = document.querySelector("[data-cityName]");
    const countryIcon = document.querySelector("[data-countryIcon]");
    const weatherDesc = document.querySelector("[data-weatherDesc]");
    const weatherIcon = document.querySelector("[data-weatherIcon]");
    const temp = document.querySelector("[data-temp]");
    const windspeed = document.querySelector("[data-windspeed]");
    const humidity = document.querySelector("[data-humidity]");
    const cloudiness = document.querySelector("[data-cloudiness]");

    cityName.innerText = weatherInfo?.name;

    // ⚠️ FIX: added ?. before toLowerCase to avoid crash
    countryIcon.src = `https://flagcdn.com/144x108/${weatherInfo?.sys?.country?.toLowerCase()}.png`;

    weatherDesc.innerText = weatherInfo?.weather?.[0]?.description;
    weatherIcon.src = `https://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`;

    // ⚠️ Convert Kelvin → Celsius (optional but correct)
    temp.innerText = (weatherInfo?.main?.temp - 273.15).toFixed(2) + "°C";

    windspeed.innerText = weatherInfo?.wind?.speed;
    humidity.innerText = weatherInfo?.main?.humidity;
    cloudiness.innerText = weatherInfo?.clouds?.all;
}

// get user location
function getLocation(){
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    } else{
        alert("Your Browser Doesn't support Geolocation");
    }
}

// store coordinates in session storage
function showPosition(position) {
    const userCoordinates = {
        lat : position.coords.latitude,
        lon : position.coords.longitude,
    };

    // store as string
    sessionStorage.setItem("user-coordinates", JSON.stringify(userCoordinates));

    fetchUserWeatherInfo(userCoordinates);
}

// grant access button
const grantAccessbtn = document.querySelector("[data-grantAccess]");
grantAccessbtn.addEventListener("click", getLocation);

// search form
const searchInput = document.querySelector("[data-searchInput]");

searchForm.addEventListener("submit", (e)=>{
    e.preventDefault(); // ⚠️ FIX: added ()

    let cityName = searchInput.value;

    // ⚠️ better empty check
    if(cityName.trim() === ""){
        return;
    } else {
        fetchSearchWeatherInfo(cityName);
    }
});

// fetch weather using city name
async function fetchSearchWeatherInfo(cityName) {
    loadingScreen.classList.add("active");
    userInfoContainer.classList.remove("active");
    grantAccessContainer.classList.remove("active");

    try {
        // ⚠️ FIX: cityName instead of undefined 'city'
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}`
        );

        const data = await response.json();

        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");

        renderWeatherInfo(data);

    } catch (error) {
        loadingScreen.classList.remove("active");
        console.log(error);
    }
}