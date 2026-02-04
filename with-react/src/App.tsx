import { useEffect, useState } from "react";
import "./index.css";
import axios from "axios";

export function App() {
  const [count, setCount] = useState(0);

  function addNewWeatherTicker() {
    setCount(count + 1)
  }

  function clearAllTickers() {
    setCount(0);
  }

  let arr = [];
  for (let i = 0; i < count; i++) {
    arr.push(<WeatherTicker />)
  }

  return <div>
    <div>
      <button onClick={addNewWeatherTicker}>Add a new weather ticker</button>
      <button onClick={clearAllTickers}>CLear all tickers</button>
    </div>
    <div>
      {arr}
    </div>
  </div>
}



function WeatherTicker() {
  const [weather, setWeather] = useState(0);
  const [latitude, setLatitude] = useState(28.644800);
  const [longtitude, setLongtitude] = useState(77.216721);
  console.log("re-render happened");

  useEffect(function() {
    console.log("component mounted");
    axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longtitude}&current_weather=true&timezone=Asia/Kolkata`)
      .then(response => {
        setWeather(response.data.current_weather.temperature + Math.random());
      })

    let interval = setInterval(() => {
      axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longtitude}&current_weather=true&timezone=Asia/Kolkata`)
        .then(response => {
          setWeather(response.data.current_weather.temperature + Math.random());
        })

    }, 5 * 1000)

    return function() {
      console.log("component unmounted");
      clearInterval(interval);
    }

  }, [latitude, longtitude]);

  function latChange() {
    setLatitude(document.getElementById("lat").value)
  }

  function longChange() {
    setLongtitude(document.getElementById("long").value)
  }
  
  return (
    <div>
      <div className="inner" id="currentWeather">
        <input id="lat" type="text" placeholder="latitude" onChange={latChange} />
        <input id="long" type="text" placeholder="longitude" onChange={longChange} />
        Lat - {latitude}
        Long - {longtitude}
        {weather === 0 ? "Loading..." : "Current weather is " + weather}
      </div>
    </div>
  );
}

export default App;
