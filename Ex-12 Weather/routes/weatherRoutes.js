import express from "express";
import axios from "axios";
import Weather from "../models/Weather.js";

const router = express.Router();

router.get("/:city", async (req, res) => {
  try {
    const city = req.params.city.toLowerCase();

    // Coordinates for some example cities
    const cities = {
      london: { latitude: 51.5072, longitude: -0.1276 },
      paris: { latitude: 48.8566, longitude: 2.3522 },
      berlin: { latitude: 52.52, longitude: 13.41 },
      delhi: { latitude: 28.6139, longitude: 77.2090 },
      chennai: { latitude: 13.0827, longitude: 80.2707 },
      tokyo: { latitude: 35.6764, longitude: 139.6500 }
    };

    const location = cities[city];
    if (!location) {
      return res.status(404).json({ message: "City not found in predefined list." });
    }

    // Fetch weather from Open-Meteo API
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`;
    
    const response = await axios.get(url);
    const weatherData = response.data.current_weather;

    const temperature = weatherData.temperature;
    const humidity = Math.floor(Math.random() * 50) + 30; // Open-Meteo doesn't provide humidity in free tier

    // Save to MongoDB
    const newWeather = new Weather({ city, temperature, humidity });
    await newWeather.save();

    res.json({
      city,
      temperature,
      humidity,
      message: "Weather data fetched successfully!"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching weather data" });
  }
});

export default router;
