const city_input = document.querySelector('.city-input');
const search_btn = document.querySelector('.search-btn');
const apikey = '33451fe19c708939755838ac1c38ddb9';

const error = document.querySelector('.message-error');
const weatherinfo = document.querySelector('.weather-info');
const search = document.querySelector('.message-search');

const city_name = document.querySelector('.city-txt');
const temp_val = document.querySelector('.temp-txt');
const humidity_val = document.querySelector('.humidity-txt');
const speed_val = document.querySelector('.speed-txt');
const date_val = document.querySelector('.date-txt');
const condition_img = document.querySelector('.forecast-img');
const weather_condition = document.querySelector('.weather-txt');


search_btn.addEventListener("click",() =>{
    if(city_input.value != ''){
        updateweatherdata(city_input.value);
        city_input.value = '';
        city_input.blur();
    }
})

city_input.addEventListener('keydown', (event) =>{
    if(event.key == 'Enter' && city_input.value != ''){
        if(city_input.value != ''){
        updateweatherdata(city_input.value);
        city_input.value = '';
        city_input.blur();
    }
    }
})


async function getfetchdata(endpoint,city){
    const apiurl =  `https://api.openweathermap.org/data/2.5/${endpoint}?q=${city}&appid=${apikey}&units=metric`;
    const reponse = await fetch(apiurl);
    return reponse.json()
}

function showsectiondisplay(section){
    [weatherinfo , error , search]
    .forEach (section => section.style.display = 'none')
    section.style.display = 'flex'
}

function getweathericon(id){
    if(id<=232) return 'thunderstorm.svg'
    if(id<=321) return 'drizzle.svg'
    if(id<=531) return 'rain.svg'
    if(id<=622) return 'snow.svg'
    if(id<=781) return 'atmosphere.svg'
    if(id==800) return 'clear.svg'
    if(id<=804) return 'clouds.svg'
    
}

function getcurrentdate(){
    const currentdate = new Date();
    const options={
        weekday: 'short',
        day: '2-digit',
        month: 'short'
    }
    return currentdate.toLocaleDateString('en-GB',options)
}

async function getforecast(city){
    const days_forecast = await getfetchdata("forecast",city);

    const timetoken = "12:00:00";
    const today = new Date().toLocaleDateString('en-CA');

    document.querySelector('.all-days-forecast').innerHTML = '';

    days_forecast.list.forEach(forecastdata => {
        if(forecastdata.dt_txt.includes(timetoken) && !forecastdata.dt_txt.includes(today)){
            console.log(forecastdata);

            const options={
                day: '2-digit',
                month: 'short'
            }

            const date = new Date(forecastdata.dt_txt).toLocaleDateString('en-GB',options);

            const cond = getweathericon(forecastdata.weather[0].id);

            const temperature = Math.round(forecastdata.main.temp) + '°C';


            const card = document.createElement('div');

            card.classList.add('day-container')
            card.innerHTML = `
                <h4>${date}</h4>
                <img src="assets/weather/${cond}"  class="day-img">
                <h4>${temperature}</h4>
            
            `;
    
            document.querySelector('.all-days-forecast').appendChild(card);
            
    }

    
    
})
}

async function updateweatherdata(city){
    const weatherdata = await getfetchdata("weather",city);
    
    if(weatherdata.cod != 200){
        showsectiondisplay(error)
        return
    }
    console.log(weatherdata)

    const{
        name,
        main :{temp,humidity},
        weather: [{id,description}],
        wind:{speed},
    } = weatherdata

    city_name.textContent = name;
    temp_val.textContent = Math.round(temp) + '°C';
    humidity_val.textContent = humidity+'%';
    speed_val.textContent = speed+' km/h';
    weather_condition.textContent = description;
    
    condition_img.src = `assets/weather/${getweathericon(id)}`;
    
    date_val.textContent = getcurrentdate();

    await getforecast(city);
    
    showsectiondisplay(weatherinfo)
}
