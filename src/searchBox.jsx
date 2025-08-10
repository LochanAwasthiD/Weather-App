import TextField from '@mui/material/TextField';
import {React} from 'react';    
import Button from '@mui/material/Button';
import { useState } from 'react';
import WeatherApp from './WeatherApp';




export default  function searchBox({updateInfo}) {
 let[city, setCity] = useState(" ");
  // API URL and Key
  // Note: Replace with your actual API key
  // The API URL may vary based on the service you are using.
  // This example uses OpenWeatherMap's One Call API.
  const Api_url = "https://api.openweathermap.org/data/2.5/weather";
  const Api_Key = "2a0277ec6209f30e2ea6d6b0e5764494"

  let getweather = async ()=>{
    let res = await fetch(`${Api_url}?q=${city}&appid=${Api_Key}&units=metric`);
    let jjson = await res.json();

    let result = {
      city: jjson.name,
      country: jjson.sys.country,
      temperature: jjson.main.temp,
      description: jjson.weather[0].description,
      humidity: jjson.main.humidity,
      windSpeed: jjson.wind.speed
    };
    console.log(result);
    return result;
  };

  const handleChange = (event)=>{
    setCity(
      event.target.value
    )
  }

  let handleSubmit = async(event) => {
    event.preventDefault();
    console.log("City Name: ", city);
    // Here you can add the logic to fetch weather data based on the city
    setCity(" "); // Clear the input after submission
    let info = await getweather();
    updateInfo(info);
  }

  return (
    <>
   <form onSubmit={handleSubmit}>
    <TextField id="City" label="City Name" variant="outlined"  required onChange={handleChange} value={city}/>
   &nbsp;&nbsp;<Button type='submit' variant="contained">Search</Button>
   </form>
  </>
  );
}   