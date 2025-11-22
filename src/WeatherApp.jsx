import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";


export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelsLike: 22.4,
        humidity: 38,
        temp: 23.05,
        tempMax: 23.05,
        tempMin: 23.05,
        weather: "haze"
    });

    const [show, setShow] = useState(false);

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
        setShow(true);
    }

    

    return (
        <div>
            <h1 style={{textAlign: "center"}}>Weather App by Akif</h1>
            {<SearchBox updateInfo={updateInfo} />}
            {show && <InfoBox info={weatherInfo} />}

        </div>
    )
}