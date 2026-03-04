import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator, Linking } from 'react-native';
import { getUniversities } from '../services/api';

export default function UniversityScreen() {
  const [country, setCountry] = useState('');
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!country) return;
    setLoading(true);
    const data = await getUniversities(country);
    setUniversities(data);
    setLoading(false);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.uniName}>{item.name}</Text>
      <Text style={styles.uniDomain}>{item.domains[0]}</Text>
      <TouchableOpacity onPress={() => Linking.openURL(item.web_pages[0])}>
        <Text style={styles.link}>{item.web_pages[0]}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscador de Universidades</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingresa un país (en inglés)"
        value={country}
        onChangeText={setCountry}
      />
      <TouchableOpacity style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#007AFF" />}

      <FlatList
        data={universities}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#5856D6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  card: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  uniName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  uniDomain: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  link: {
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
});
