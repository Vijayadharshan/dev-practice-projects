let input = document.getElementById("cityInput")
let citySearch = document.getElementById("searchBtn")
let cityname = document.getElementById("cityName")
let countryName = document.getElementById("countryName")
let temp = document.getElementById("temperature")
let weatherCondition = document.getElementById("weatherCondition")
let feelsLike = document.getElementById("feelsLike")
let humidity = document.getElementById("humidity")
let windSpeed = document.getElementById("windSpeed")
let message = document.getElementById("message")
let forecastContainer = document.getElementById("forecastContainer")

function weathercode(weatherCode, id, type){
    if(type === "word")
        {if(weatherCode === 0) id.innerText = "Clear Sky"
        else if (weatherCode === 1 ) id.innerText = "Mainly Clear"
        else if (weatherCode === 2 ) id.innerText = "Partly Cloudy"
        else if (weatherCode === 3 ) id.innerText = "Overcast"
        else if (weatherCode === 51 || weatherCode === 53 || weatherCode === 55 ) id.innerText = "Drizzle"
        else if (weatherCode === 45 || weatherCode === 48 ) id.innerText = "Fog"
        else if (weatherCode === 61 || weatherCode === 63 || weatherCode === 65 ) id.innerText = "Rain"
        else if (weatherCode === 71 || weatherCode === 73 || weatherCode === 75 ) id.innerText = "Snow"
        else if (weatherCode === 95) id.innerText = "Thunderstorm"}
    else if(type=== "icon"){
        if(weatherCode === 0) id.innerText = "☀️"
        else if (weatherCode === 1 ) id.innerText = "☁️"
        else if (weatherCode === 2 ) id.innerText = "☁️"
        else if (weatherCode === 3 ) id.innerText = "☁️"
        else if (weatherCode === 51 || weatherCode === 53 || weatherCode === 55 ) id.innerText = "🌦️"
        else if (weatherCode === 45 || weatherCode === 48 ) id.innerText = "🌫️"
        else if (weatherCode === 61 || weatherCode === 63 || weatherCode === 65 ) id.innerText = "🌧️"
        else if (weatherCode === 71 || weatherCode === 73 || weatherCode === 75 ) id.innerText = "❄️"
        else if (weatherCode === 95) id.innerText = "⛈️"

    }
}
async function weather(){
    let city = input.value.trim()
    if (city === "") {
        message.innerText = "Enter a valid City Name"
        return
    }
    message.innerText = "Fetching weather......."
    let apiUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    try{
        citySearch.disabled = true
        citySearch.innerText = "Loading...."
        const response = await fetch(apiUrl)
        if(!response.ok) throw new Error("Request Failed")
        const data = await response.json()
        if(!data.results || data.results.length === 0){
            message.innerText = "City Not Found"
            throw new Error("City Not Found")
        }
        let lat = (data.results[0].latitude)
        let long = (data.results[0].longitude)

        let weatherApiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`
        
        
        const weatherResponse = await fetch(weatherApiUrl)
        if(!weatherResponse.ok) throw new Error("Request Failed")
        const weatherData = await weatherResponse.json()
        message.innerText=""

        cityname.innerText = data.results[0].name
        countryName.innerText = data.results[0].country
        temp.innerText = `${weatherData.current.temperature_2m}${weatherData.current_units.temperature_2m}`
        feelsLike.innerText = `${weatherData.current.apparent_temperature}${weatherData.current_units.apparent_temperature}`
        humidity.innerText = `${weatherData.current.relative_humidity_2m}${weatherData.current_units.relative_humidity_2m}`
        windSpeed.innerText = `${weatherData.current.wind_speed_10m}${weatherData.current_units.wind_speed_10m}`

        let weatherCode = weatherData.current.weather_code
        weathercode(weatherCode, weatherCondition, "word")
        
        
        forecastContainer.innerHTML = ""
        for(let i = 0; i<5; i++){
            let date = weatherData.daily.time[i]
            let code = weatherData.daily.weather_code[i]
            let tempMax = weatherData.daily.temperature_2m_max[i]
            let tempMin = weatherData.daily.temperature_2m_min[i]
            
            const taskDiv = document.createElement('div')
            taskDiv.classList.add('forecast-card')

            const p1 = document.createElement('p')
            let formattedDate = new Date(date).toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric"
            })
            p1.innerText = formattedDate
            p1.classList.add("date")

            const p2 = document.createElement('p')
            weathercode(code, p2, "icon")
            p2.classList.add("code")

            const p3 = document.createElement('p')
            p3.innerText = `${tempMax}${weatherData.daily_units.temperature_2m_max}`
            p3.classList.add("maxtemp")

            const p4 = document.createElement('p')
            p4.innerText = `${tempMin}${weatherData.daily_units.temperature_2m_min}`
            p4.classList.add("mintemp")

            taskDiv.appendChild(p1)
            taskDiv.appendChild(p2)
            taskDiv.appendChild(p3)
            taskDiv.appendChild(p4)
            forecastContainer.appendChild(taskDiv)


        }
    
    }

    catch(err){
        message.innerText = `Request Failed: ${err.message}`
    }
    finally{
        citySearch.disabled = false
        citySearch.innerText = "Search"
    }
}

citySearch.addEventListener('click', () => {
    weather()


})

document.addEventListener('keydown', (e) =>{
    if (e.key === "Enter"){
        weather()
    }
})