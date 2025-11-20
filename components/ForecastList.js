import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export const ForecastList = ({ forecasts, loading, error }) => {
  // Return loading state
  if (loading) {
    return null;
  }

  // Return error state
  if (error) {
    return null;
  }

  // Return null if no forecasts available
  if (!forecasts || forecasts.length === 0) {
    return null;
  }

  // Helper function to format date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
    const dayNum = date.getDate();
    return `${dayName} ${dayNum}`;
  };

  // Helper function to get weather emoji
  const getWeatherEmoji = (description) => {
    if (description.includes("clear") || description.includes("sunny"))
      return "☀️";
    if (description.includes("cloud")) return "☁️";
    if (description.includes("rain")) return "🌧️";
    if (description.includes("drizzle")) return "🌦️";
    if (description.includes("thunder")) return "⛈️";
    if (description.includes("snow")) return "❄️";
    return "🌤️";
  };

  return (
    <View style={styles.forecastContainer}>
      <Text style={styles.forecastTitle}>5-Day Forecast</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
      >
        {forecasts.map((forecast, index) => (
          <View key={index} style={styles.forecastCard}>
            {/* Date */}
            <Text style={styles.forecastDate}>{formatDate(forecast.dt)}</Text>

            {/* Weather Emoji */}
            <Text style={styles.forecastEmoji}>
              {getWeatherEmoji(forecast.weather[0].description)}
            </Text>

            {/* Temperature */}
            <View style={styles.tempContainer}>
              <Text style={styles.forecastTemp}>
                {Math.round(forecast.main.temp)}°
              </Text>
            </View>

            {/* Weather Description */}
            <Text style={styles.forecastDescription}>
              {forecast.weather[0].main}
            </Text>

            {/* Additional Info */}
            <View style={styles.forecastInfo}>
              <Text style={styles.forecastDetail}>
                💧 {forecast.main.humidity}%
              </Text>
              <Text style={styles.forecastDetail}>
                💨 {forecast.wind.speed}m/s
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  forecastContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  forecastTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 12,
  },
  scrollView: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  forecastCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginRight: 10,
    width: 110,
    alignItems: "center",
    borderLeftWidth: 4,
    borderLeftColor: "#3B82F6",
  },
  forecastDate: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  forecastEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  tempContainer: {
    marginBottom: 4,
  },
  forecastTemp: {
    fontSize: 20,
    fontWeight: "800",
    color: "#3B82F6",
  },
  forecastDescription: {
    fontSize: 11,
    color: "#6B7280",
    marginBottom: 8,
    fontWeight: "600",
    textAlign: "center",
  },
  forecastInfo: {
    width: "100%",
  },
  forecastDetail: {
    fontSize: 10,
    color: "#9CA3AF",
    fontWeight: "500",
    marginBottom: 2,
  },
});
