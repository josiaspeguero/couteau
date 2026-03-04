import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { getWeather } from '../services/api';

export default function WeatherScreen() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    setLoading(true);
    const data = await getWeather();
    setWeather(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clima en Rep. Dom.</Text>
      {weather && weather.current_weather ? (
        <View style={styles.weatherCard}>
            <Image 
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/869/869869.png' }} 
                style={styles.icon} 
            />
          <Text style={styles.temp}>{weather.current_weather.temperature}°C</Text>
          <Text style={styles.desc}>Código Clima: {weather.current_weather.weathercode}</Text>
          <Text style={styles.date}>Fecha: {new Date().toLocaleDateString()}</Text>
        </View>
      ) : (
        <Text>No se pudo cargar el clima.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0F7FA',
  },
  loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#006064',
  },
  weatherCard: {
    backgroundColor: '#fff',
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  icon: {
      width: 100,
      height: 100,
      marginBottom: 20
  },
  temp: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#333',
  },
  desc: {
    fontSize: 18,
    color: '#666',
    marginTop: 10,
  },
  date: {
      marginTop: 20,
      fontSize: 16,
      color: '#888'
  }
});
