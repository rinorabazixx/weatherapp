import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { getWeather, getForecast } from "../services/weatherService";
import { ForecastList } from "./ForecastList";

export const WeatherCard = () => {
  // State to store fetched weather data
  const [weather, setWeather] = useState(null);

  // State to track loading status
  const [loading, setLoading] = useState(true);

  // State to handle error messages
  const [error, setError] = useState(null);

  // State for search input
  const [searchCity, setSearchCity] = useState("");

  // State to store fetched forecast data
  const [forecasts, setForecasts] = useState([]);

  // State to track loading status of forecast
  const [forecastLoading, setForecastLoading] = useState(false);

  // Fetch weather and forecast data function
  const fetchWeatherData = async (city = "Pristina") => {
    setLoading(true);
    setForecastLoading(true);
    try {
      // Call weather service to fetch data
      const data = await getWeather(city);
      setWeather(data);

      // Fetch forecast data
      const forecastData = await getForecast(city);
      setForecasts(forecastData);

      // Clear any previous errors
      setError(null);
    } catch (err) {
      // Store error message in state
      setError(err.message);

      // Log error for debugging
      console.error("Failed to fetch data:", err);
    } finally {
      // Set loading to false after fetch completes
      setLoading(false);
      setForecastLoading(false);
    }
  };

  // useEffect hook runs when component mounts
  useEffect(() => {
    fetchWeatherData();
  }, []); // Empty dependency array means this runs only on mount

  // Handle search button press
  const handleSearch = () => {
    if (searchCity.trim()) {
      fetchWeatherData(searchCity.trim());
      setSearchCity("");
    }
  };

  // Helper function to convert country code to flag emoji
  const getCountryFlag = (countryCode) => {
    if (!countryCode) return "";
    const codePoints = countryCode
      .toUpperCase()
      .split("")
      .map((char) => 127397 + char.charCodeAt());
    return String.fromCodePoint(...codePoints);
  };

  // Helper function to get country name from country code
  const getCountryName = (countryCode) => {
    const countryNames = {
      US: "United States",
      GB: "United Kingdom",
      FR: "France",
      DE: "Germany",
      IT: "Italy",
      ES: "Spain",
      PT: "Portugal",
      NL: "Netherlands",
      BE: "Belgium",
      CH: "Switzerland",
      AT: "Austria",
      SE: "Sweden",
      NO: "Norway",
      DK: "Denmark",
      FI: "Finland",
      PL: "Poland",
      CZ: "Czechia",
      SK: "Slovakia",
      HU: "Hungary",
      RO: "Romania",
      BG: "Bulgaria",
      GR: "Greece",
      HR: "Croatia",
      RS: "Serbia",
      MK: "Macedonia",
      XK: "Kosovo",
      AL: "Albania",
      TR: "Turkey",
      RU: "Russia",
      UA: "Ukraine",
      IN: "India",
      JP: "Japan",
      CN: "China",
      AU: "Australia",
      NZ: "New Zealand",
      CA: "Canada",
      MX: "Mexico",
      BR: "Brazil",
      AR: "Argentina",
      ZA: "South Africa",
      EG: "Egypt",
    };
    return countryNames[countryCode] || countryCode;
  };

  // Show loading indicator while fetching
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  // Show error message if fetch failed
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  // Display weather data if available
  return (
    <ScrollView
      style={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search city..."
          placeholderTextColor="#9CA3AF"
          value={searchCity}
          onChangeText={setSearchCity}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        {/* Header with gradient background */}
        <View style={styles.headerGradient}>
          <Text style={styles.city}>{weather?.name}</Text>
          <Text style={styles.country}>
            {getCountryFlag(weather?.sys?.country)}{" "}
            {getCountryName(weather?.sys?.country)}
          </Text>
        </View>

        {/* Main Temperature Display */}
        <View style={styles.temperatureSection}>
          <Text style={styles.weatherEmoji}>
            {weather?.weather[0].main === "Clear"
              ? "☀️"
              : weather?.weather[0].main === "Clouds"
              ? "☁️"
              : weather?.weather[0].main === "Rain"
              ? "🌧️"
              : weather?.weather[0].main === "Drizzle"
              ? "🌦️"
              : weather?.weather[0].main === "Thunderstorm"
              ? "⛈️"
              : weather?.weather[0].main === "Snow"
              ? "❄️"
              : "🌤️"}
          </Text>
          <Text style={styles.temperature}>
            {Math.round(weather?.main.temp)}°
          </Text>
          <Text style={styles.description}>{weather?.weather[0].main}</Text>
          <Text style={styles.feelsLike}>
            Feels like {Math.round(weather?.main.feels_like)}°C
          </Text>
        </View>

        {/* Primary Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statBox, styles.statBoxLeft]}>
            <Text style={styles.statIcon}>💧</Text>
            <Text style={styles.statLabel}>Humidity</Text>
            <Text style={styles.statValue}>{weather?.main.humidity}%</Text>
          </View>
          <View style={[styles.statBox, styles.statBoxRight]}>
            <Text style={styles.statIcon}>💨</Text>
            <Text style={styles.statLabel}>Wind Speed</Text>
            <Text style={styles.statValue}>{weather?.wind.speed} m/s</Text>
          </View>
        </View>

        {/* Secondary Stats */}
        <View style={styles.secondaryStats}>
          <View style={styles.secondaryStat}>
            <Text style={styles.secondaryLabel}>Pressure</Text>
            <Text style={styles.secondaryValue}>
              {weather?.main.pressure} hPa
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.secondaryStat}>
            <Text style={styles.secondaryLabel}>Visibility</Text>
            <Text style={styles.secondaryValue}>
              {(weather?.visibility / 1000).toFixed(1)} km
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.secondaryStat}>
            <Text style={styles.secondaryLabel}>Max Temp</Text>
            <Text style={styles.secondaryValue}>
              {Math.round(weather?.main.temp_max)}°C
            </Text>
          </View>
        </View>

        {/* Wind Details */}
        <View style={styles.windSection}>
          <Text style={styles.sectionTitle}>Wind Details</Text>
          <View style={styles.windContent}>
            <View style={styles.windItem}>
              <Text style={styles.windLabel}>Speed</Text>
              <Text style={styles.windValue}>{weather?.wind.speed} m/s</Text>
            </View>
            <View style={styles.windDivider} />
            <View style={styles.windItem}>
              <Text style={styles.windLabel}>Degree</Text>
              <Text style={styles.windValue}>
                {weather?.wind.deg || "N/A"}°
              </Text>
            </View>
            <View style={styles.windDivider} />
            <View style={styles.windItem}>
              <Text style={styles.windLabel}>Gust</Text>
              <Text style={styles.windValue}>
                {weather?.wind.gust?.toFixed(1) || "N/A"} m/s
              </Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Last updated just now</Text>
        </View>
      </View>

      {/* Forecast List */}
      <ForecastList
        forecasts={forecasts}
        loading={forecastLoading}
        error={error}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    color: "#1F2937",
    fontWeight: "500",
  },
  searchButton: {
    backgroundColor: "#3B82F6",
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  searchButtonText: {
    fontSize: 18,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
  },
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 12,
    marginVertical: 16,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  headerGradient: {
    backgroundColor: "linear-gradient(135deg, #667EEA 0%, #764BA2 100%)",
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: "center",
    backgroundColor: "#3B82F6",
  },
  city: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  country: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginTop: 4,
    fontWeight: "500",
  },
  temperatureSection: {
    alignItems: "center",
    paddingVertical: 32,
    paddingHorizontal: 20,
    backgroundColor: "#F8FAFC",
  },
  weatherEmoji: {
    fontSize: 64,
    marginBottom: 12,
  },
  temperature: {
    fontSize: 72,
    fontWeight: "200",
    color: "#1F2937",
    letterSpacing: -2,
  },
  description: {
    fontSize: 18,
    color: "#6B7280",
    textTransform: "capitalize",
    fontWeight: "600",
    marginTop: 8,
  },
  feelsLike: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 8,
    fontWeight: "500",
  },
  statsGrid: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 16,
    gap: 12,
  },
  statBox: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  statBoxLeft: {
    backgroundColor: "#E0F2FE",
    borderLeftWidth: 4,
    borderLeftColor: "#0284C7",
  },
  statBoxRight: {
    backgroundColor: "#FEF3C7",
    borderLeftWidth: 4,
    borderLeftColor: "#F59E0B",
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#64748B",
    fontWeight: "600",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    color: "#1F2937",
    fontWeight: "800",
  },
  secondaryStats: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#F9FAFB",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  secondaryStat: {
    flex: 1,
    alignItems: "center",
  },
  secondaryLabel: {
    fontSize: 11,
    color: "#9CA3AF",
    fontWeight: "600",
    marginBottom: 6,
  },
  secondaryValue: {
    fontSize: 16,
    color: "#1F2937",
    fontWeight: "700",
  },
  divider: {
    width: 1,
    backgroundColor: "#D1D5DB",
    marginHorizontal: 12,
  },
  windSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#FFFFFF",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 12,
  },
  windContent: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingVertical: 16,
  },
  windItem: {
    flex: 1,
    alignItems: "center",
  },
  windLabel: {
    fontSize: 11,
    color: "#9CA3AF",
    fontWeight: "600",
    marginBottom: 6,
  },
  windValue: {
    fontSize: 16,
    color: "#1F2937",
    fontWeight: "700",
  },
  windDivider: {
    width: 1,
    backgroundColor: "#E5E7EB",
  },
  footer: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  errorText: {
    fontSize: 16,
    color: "#EF4444",
    fontWeight: "600",
  },
});
