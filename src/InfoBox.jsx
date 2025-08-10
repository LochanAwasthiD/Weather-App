import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function InfoBox({info}) {



    // This is a placeholder for the infoBox component
  return (
    <div className="info-box">
      <h2>Weather Information</h2>

      <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image="https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVzdHl8ZW58MHx8MHx8fDA%3D"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {info.city}, {info.country}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {` Description: ${info.description}`}
          <br />
          {` Temperature: ${info.temperature}°C`}
          <br />
          {` Humidity: ${info.humidity}%`}
          <br />
          {` Wind Speed: ${info.windSpeed} m/s`}    
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
    </div>
  );
}
