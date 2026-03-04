import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from './src/screens/HomeScreen';
import GenderScreen from './src/screens/GenderScreen';
import AgeScreen from './src/screens/AgeScreen';
import UniversityScreen from './src/screens/UniversityScreen';
import WeatherScreen from './src/screens/WeatherScreen';
import PokemonScreen from './src/screens/PokemonScreen';
import NewsScreen from './src/screens/NewsScreen';
import AboutScreen from './src/screens/AboutScreen';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Home">
        <Drawer.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
        <Drawer.Screen name="Gender" component={GenderScreen} options={{ title: 'Predicción de Género' }} />
        <Drawer.Screen name="Age" component={AgeScreen} options={{ title: 'Predicción de Edad' }} />
        <Drawer.Screen name="Universities" component={UniversityScreen} options={{ title: 'Universidades' }} />
        <Drawer.Screen name="Weather" component={WeatherScreen} options={{ title: 'Clima' }} />
        <Drawer.Screen name="Pokemon" component={PokemonScreen} options={{ title: 'Pokémon' }} />
        <Drawer.Screen name="News" component={NewsScreen} options={{ title: 'Noticias' }} />
        <Drawer.Screen name="About" component={AboutScreen} options={{ title: 'Acerca de' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
