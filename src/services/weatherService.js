const API_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current_weather=true";

export const getWeather = async () => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    return data.current_weather;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};