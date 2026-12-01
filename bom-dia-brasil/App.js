import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ResultadoScreen from './screens/ResultadoScreen';
import SobreScreen from './screens/SobreScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const navigationRef = createNavigationContainerRef();

function sair() {
  navigationRef.reset({ index: 0, routes: [{ name: 'Login' }] });
}

// Aba "Início": Home e Resultado ficam juntos, para o botão de voltar funcionar
function InicioStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Bom Dia Brasil',
          headerRight: () => (
            <TouchableOpacity onPress={sair}>
              <Text style={{ color: '#D32F2F', fontWeight: 'bold', fontSize: 16 }}>
                Sair
              </Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="Resultado"
        component={ResultadoScreen}
        options={{ title: 'Resultado' }}
      />
    </Stack.Navigator>
  );
}

// Barra de navegação inferior
function Abas() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#009739',
        tabBarInactiveTintColor: '#777',
        tabBarIcon: ({ color, size, focused }) => {
          const nome =
            route.name === 'Inicio'
              ? focused ? 'home' : 'home-outline'
              : focused ? 'information-circle' : 'information-circle-outline';
          return <Ionicons name={nome} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Inicio"
        component={InicioStack}
        options={{ title: 'Início', headerShown: false }}
      />
      <Tab.Screen
        name="Sobre"
        component={SobreScreen}
        options={{ title: 'Sobre' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Principal"
          component={Abas}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}