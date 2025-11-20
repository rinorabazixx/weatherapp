// API key - store this in environment variables for production
const API_KEY = "51c51d8fe5d8a4598416a64c630eca60";

// Fetch current weather data for a given city
export const getWeather = async (city = "Pristina") => {
  try {
    // Construct API URL with city parameter and API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    // Make HTTP request to OpenWeather API
    const response = await fetch(url);

    // Check if response status is successful (200-299)
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    // Parse response body as JSON
    const weatherData = await response.json();

    // Log successful result to console
    console.log("Weather data fetched:", weatherData);

    // Return the weather data to caller
    return weatherData;
  } catch (error) {
    // Catch and log any errors during fetch or parsing
    console.error("Error fetching weather:", error.message);

    // Re-throw error for caller to handle if needed
    throw error;
  }
};

// Fetch 5-day forecast data for a given city
export const getForecast = async (city = "Pristina") => {
  try {
    // Construct API URL for forecast endpoint
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

    // Make HTTP request to OpenWeather Forecast API
    const response = await fetch(url);

    // Check if response status is successful (200-299)
    if (!response.ok) {
      throw new Error(`Forecast API error: ${response.status}`);
    }

    // Parse response body as JSON
    const forecastData = await response.json();

    // Extract one forecast per day (noon - 12:00:00)
    const dailyForecasts = {};

    forecastData.list.forEach((forecast) => {
      // Get date from forecast timestamp
      const date = new Date(forecast.dt * 1000);
      const dateKey = date.toISOString().split("T")[0];
      const hour = date.getHours();

      // Store forecast closest to noon (12:00) for each day
      if (
        !dailyForecasts[dateKey] ||
        Math.abs(hour - 12) <
          Math.abs(new Date(dailyForecasts[dateKey].dt * 1000).getHours() - 12)
      ) {
        dailyForecasts[dateKey] = forecast;
      }
    });

    // Convert object to array and sort by date
    const parsedForecasts = Object.values(dailyForecasts)
      .sort((a, b) => a.dt - b.dt)
      .slice(0, 5); // Get only 5 days

    // Log successful result to console
    console.log("Forecast data fetched:", parsedForecasts);

    // Return the parsed forecast data
    return parsedForecasts;
  } catch (error) {
    // Catch and log any errors during fetch or parsing
    console.error("Error fetching forecast:", error.message);

    // Re-throw error for caller to handle if needed
    throw error;
  }
};

// Test the function for Pristina
// getWeather();
