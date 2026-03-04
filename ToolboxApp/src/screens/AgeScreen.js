import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { predictAge } from '../services/api';

export default function AgeScreen() {
  const [name, setName] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!name.trim()) return;
    setResult(null);
    setLoading(true);
    const data = await predictAge(name.trim());
    setResult(data);
    setLoading(false);
  };

  const getAgeCategory = (age) => {
    if (age <= 12) return { label: 'Niño', image: 'https://cdn-icons-png.flaticon.com/512/2922/2922510.png' };
    if (age <= 18) return { label: 'Adolescente', image: 'https://cdn-icons-png.flaticon.com/512/2922/2922521.png' };
    if (age <= 35) return { label: 'Joven Adulto', image: 'https://cdn-icons-png.flaticon.com/512/2922/2922561.png' };
    if (age <= 60) return { label: 'Adulto', image: 'https://cdn-icons-png.flaticon.com/512/2922/2922579.png' };
    return { label: 'Anciano', image: 'https://cdn-icons-png.flaticon.com/512/2922/2922656.png' };
  };

  const category = result ? getAgeCategory(result.age) : null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Predicción de Edad</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingresa un nombre"
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity style={styles.button} onPress={handlePredict}>
        <Text style={styles.buttonText}>Predecir</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#007AFF" />}

      {result && (
        <View style={styles.resultContainer}>
          <Text style={styles.ageText}>{result.age} años</Text>
          <Text style={styles.categoryText}>{category.label}</Text>
          <Image source={{ uri: category.image }} style={styles.image} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#34C759',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  resultContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  ageText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#333',
  },
  categoryText: {
    fontSize: 24,
    color: '#666',
    marginBottom: 20,
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
});
