import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { Audio } from 'expo-av';
import { getPokemon } from '../services/api';

export default function PokemonScreen() {
  const [name, setName] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sound, setSound] = useState();

  const handleSearch = async () => {
    if (!name) return;
    setLoading(true);
    setPokemon(null);
    const data = await getPokemon(name);
    setPokemon(data);
    setLoading(false);
  };

  async function playSound(url) {
    if (!url) return;
    const { sound } = await Audio.Sound.createAsync(
       { uri: url }
    );
    setSound(sound);
    await sound.playAsync();
  }

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Busca tu Pokémon</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre del Pokémon (ej: pikachu)"
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#FF3B30" />}

      {pokemon && (
        <View style={styles.resultContainer}>
          <Text style={styles.pokeName}>{pokemon.name}</Text>
          <Image 
            source={{ uri: pokemon.sprites.front_default }} 
            style={styles.image} 
          />
          <Text style={styles.info}>Experiencia Base: {pokemon.base_experience}</Text>
          <Text style={styles.info}>Habilidades:</Text>
          {pokemon.abilities.map((a, index) => (
              <Text key={index} style={styles.ability}>- {a.ability.name}</Text>
          ))}
          
          <TouchableOpacity 
            style={styles.soundButton} 
            onPress={() => playSound(pokemon.cries.latest)}
          >
             <Text style={styles.soundButtonText}>🔊 Reproducir Sonido</Text>
          </TouchableOpacity>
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
    backgroundColor: '#FF3B30',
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
  pokeName: {
    fontSize: 32,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginBottom: 10,
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  info: {
      fontSize: 18,
      marginVertical: 5
  },
  ability: {
      fontSize: 16,
      color: '#666'
  },
  soundButton: {
      marginTop: 20,
      backgroundColor: '#FFCC00',
      padding: 10,
      borderRadius: 20
  },
  soundButtonText: {
      color: '#333',
      fontWeight: 'bold'
  }
});
