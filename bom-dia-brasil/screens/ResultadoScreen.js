import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ResultadoScreen({ route }) {

  const { dados } = route.params;

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Resultado da Consulta
      </Text>

      <Text style={styles.cidade}>
         {dados.cidade}
      </Text>

      <Text style={styles.info}>
         Temperatura: {dados.temperatura}°C
      </Text>

      <Text style={styles.info}>
         Clima: {dados.clima}
      </Text>

      <Text style={styles.info}>
         Umidade: {dados.umidade}%
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EAF6FF',
    padding: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0057B8',
    marginBottom: 30,
  },

  cidade: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  info: {
    fontSize: 20,
    marginVertical: 5,
  },

});