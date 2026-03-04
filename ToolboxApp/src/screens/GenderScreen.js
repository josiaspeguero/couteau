import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { predictGender } from '../services/api';

export default function GenderScreen() {
  const [name, setName] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!name.trim()) return;
    setResult(null);
    setLoading(true);
    const data = await predictGender(name.trim());
    setResult(data);
    setLoading(false);
  };

  const getBackgroundColor = () => {
    if (!result || !result.gender) return '#ffffff';
    return result.gender === 'male' ? '#e3f2fd' : '#fce4ec';
  };

  const getColor = () => {
    if (!result || !result.gender) return '#333';
    return result.gender === 'male' ? '#1976D2' : '#C2185B';
  };

  const getGenderText = () => {
    if (!result || !result.gender) return 'No determinado';
    return result.gender === 'male' ? 'Masculino' : 'Femenino';
  };

  return (
    <View style={[styles.container, { backgroundColor: getBackgroundColor() }]}>
      <Text style={styles.title}>Predicción de Género</Text>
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
          <Text style={[styles.resultText, { color: getColor() }]}>
            Género: {getGenderText()}
          </Text>
          <Text style={styles.probabilityText}>
            Probabilidad: {result.probability ? (result.probability * 100).toFixed(1) : 0}%
          </Text>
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
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#007AFF',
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
  resultText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  probabilityText: {
    fontSize: 18,
    color: '#666',
  },
});
