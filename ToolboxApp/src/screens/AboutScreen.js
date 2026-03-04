import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../../assets/perfil.png')} 
        style={styles.photo} 
      />
      <Text style={styles.name}>Josias Peguero</Text>
      <Text style={styles.info}>809 391 4895</Text>
      <Text style={styles.bio}>
        Intento de programador
      </Text>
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
  photo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  info: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  bio: {
    marginTop: 20,
    fontSize: 18,
    color: '#444',
    textAlign: 'center',
    lineHeight: 24,
    fontStyle: 'italic',
    paddingHorizontal: 20,
  },
});
