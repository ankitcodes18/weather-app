import React, { useEffect } from 'react'
import { useState } from 'react';
import './SearchPage.css'
const SearchPage = () => {
  const API_KEY = "9daa0fbf20917b8425a3d9eb33bb399f";
  
  
  

  const [statename , setStatename] = useState("Delhi");
  const[tempstatename , setTempstatename] = useState("");
  const [temperature , setTemperature] = useState(29);
  const [mintemperature , setMinTemperature] = useState(29);
  const [maxtemperature , setMaxTemperature] = useState(29);
  const [humidity , setHumidity] = useState();
  const [feelslike , setFeelsLike] = useState();
  const [winddegree , setWinddegree] = useState();
  const [windspeed , setWindspeed] = useState();
  const [sunrisetime , setSunriseTime] = useState();
  const [sunsettime , setSunsetTime] = useState();
  
  useEffect(() => {
    // Async IIFE inside useEffect
    (async () => {
      
      const city = "Delhi";
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("City not found");

        const result = await res.json();
        setTemperature(result.main.temp);
      setMinTemperature(result.main.temp_min);
      setMaxTemperature(result.main.temp_max);
      setHumidity(result.main.humidity);
      setFeelsLike(result.main.feels_like);
      setWinddegree(result.wind.deg);
      setWindspeed(result.wind.speed);
      setSunriseTime(result.sys.sunrise);
      setSunsetTime(result.sys.sunset);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  async function handleclick(){
    const getbtn = document.getElementById('btn');
    getbtn.textContent = "Searching.."
    const geterror = document.getElementById('error');
    geterror.textContent = ""
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${tempstatename}&appid=${API_KEY}&units=metric`;
      const response = await fetch(url);
      if(!response.ok){
        
        geterror.textContent = "City Not Found"
        getbtn.textContent = 'Search'
        return;
      }
      const result = await response.json();
      setStatename(tempstatename);
      setTemperature(result.main.temp);
      setMinTemperature(result.main.temp_min);
      setMaxTemperature(result.main.temp_max);
      setHumidity(result.main.humidity);
      setFeelsLike(result.main.feels_like);
      setWinddegree(result.wind.deg);
      setWindspeed(result.wind.speed);
      setSunriseTime(result.sys.sunrise);
      setSunsetTime(result.sys.sunset);
      console.log(result);
      console.log(temperature);
    }
    catch{
      alert("City Not Found")
    }
    getbtn.textContent = "Search"
  }
  return (
    <div className='bg-gradient-to-b from-blue-100 to-white min-h-screen '>
        <div>
          
          <div className='flex pt-2 justify-between p-3'>
            <h1 className='text-xl text-blue-500'>Weather App</h1>
            <div id='error' className='text-red-600 text-2xl'></div>
            <div className='flex gap-1'>
              <input type="text" onChange={(e) =>{setTempstatename(e.target.value)}} className='border-2 focus:outline-none pl-2 rounded' placeholder='Enter City'/>
              <button onClick={handleclick} id='btn' className='bg-blue-200 pl-1 pr-1 border-2  rounded'>Search</button>
            </div>
          </div>

          <div className='flex flex-col items-center mt-3 text-xl'>
            <h1 id='weather'>Weather for {statename}</h1>
            <div className='flex justify-center gap-2 mt-4  w-full xs:flex-col items-center'>
              <div className='w-[25%] flex flex-col items-center border-2 xs:w-[50%] mb-3 '>
                  <h2 className='text-[15px] w-[100%] text-center text-white bg-blue-700'>Temparatures</h2>
                  <div className='mt-1'>
                    <p className='text-4xl text-center'>{temperature}°C</p>
                    <p className='text-sm text-center mt-3'>Temperature is {temperature}</p>
                    <p className='text-sm text-center mt-3'>Min Temperature is {mintemperature}</p>
                    <p className='text-sm text-center mt-3 mb-10'>Max Temperature is {maxtemperature}</p>
                  </div>

              </div>
              <div className='w-[25%] flex flex-col items-center border-2 xs:w-[50%]'>
                <h2 className='text-[15px] w-[100%] text-center text-white bg-blue-700'>Humidity Info</h2>
                <div className='mt-1'>
                    <p className='text-4xl text-center'>{humidity}%</p>
                    <p className='text-sm text-center mt-3'>Wind degree is {winddegree} </p>
                    <p className='text-sm text-center mt-3'>Feels Like {feelslike}</p>
                    <p className='text-sm text-center mt-3 mb-10'>Humidity is {humidity}</p>
                  </div>
              </div>
              <div className='w-[25%] flex flex-col items-center border-2 xs:w-[50%]'>
                <h2 className='text-[15px] w-[100%] text-center text-white bg-blue-700'>Wind Info</h2>
                <div className='mt-1'>
                    <p className='text-4xl text-center'>{windspeed} km/hr</p>
                    <p className='text-sm text-center mt-3'>Wind spped  is {windspeed}</p>
                    <p className='text-sm text-center mt-3'>Sunrise Time is {sunrisetime}</p>
                    <p className='text-sm text-center mt-3 mb-10'>Sunset Time is {sunsettime}</p>
                  </div>
              </div>
            </div>
          </div>
        </div>

    </div>
  )
}

export default SearchPage
