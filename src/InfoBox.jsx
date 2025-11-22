import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({ info }) {

    const init_url = "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const HOT_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const RAIN_URL = "https://images.unsplash.com/photo-1636414795389-2cd7bb362560?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";




    return (
        <div className='cardContainer'>

            <Card sx={{ maxWidth: 345 }} className='card'>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity > 80 ? RAIN_URL: info.temp > 15 ? HOT_URL : COLD_URL}
                    title={info.humidity > 80 ? "Rainy weather": info.temp > 15 ? "Hot weather" : "Cold weather"}
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city}&nbsp;
                        {
                            info.humidity > 80 ? 
                            <ThunderstormIcon /> : 
                            info.temp > 15 ? <SunnyIcon /> : 
                            <AcUnitIcon />
                        }
                    </Typography>
                    <Typography className='typo' variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <p>City = {info.city}</p>
                        <p>Humidity = {info.humidity}&deg;C</p>
                        <p>Temperature = {info.temp}&deg;C</p>
                        <p>Max Temp = {info.tempMax}&deg;C</p>
                        <p>Min Temp = {info.tempMin}&deg;C</p>
                        <p>The weathe can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C</p>
                    </Typography>
                </CardContent>
            </Card>
        </div>

    )
}