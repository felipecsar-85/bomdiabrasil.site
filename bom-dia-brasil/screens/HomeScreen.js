import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

function descreverClima(codigo) {
  if (codigo === 0) return 'Ensolarado';
  if (codigo <= 2) return 'Parcialmente Nublado';
  if (codigo === 3) return 'Nublado';
  if (codigo === 45 || codigo === 48) return 'Neblina';
  if (codigo >= 51 && codigo <= 67) return 'Chuvoso';
  if (codigo >= 71 && codigo <= 77) return 'Neve';
  if (codigo >= 80 && codigo <= 82) return 'Chuvoso';
  if (codigo >= 95) return 'Tempestade';
  return 'Indefinido';
}

export default function HomeScreen({ navigation }) {
  const [cidade, setCidade] = useState('');
  const [carregando, setCarregando] = useState(false);

  const buscarCidade = async () => {
    if (!cidade.trim()) {
      alert('Digite o nome de uma cidade');
      return;
    }

    setCarregando(true);

    try {
      const respGeo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          cidade.trim()
        )}&count=1&language=pt&countryCode=BR`
      );
      const geo = await respGeo.json();

      if (!geo.results || geo.results.length === 0) {
        alert('Cidade não encontrada');
        return;
      }

      const local = geo.results[0];

      const respClima = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${local.latitude}&longitude=${local.longitude}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`
      );
      const clima = await respClima.json();

      navigation.navigate('Resultado', {
        dados: {
          cidade: local.name,
          temperatura: Math.round(clima.current.temperature_2m),
          clima: descreverClima(clima.current.weather_code),
          umidade: clima.current.relative_humidity_2m,
        },
      });
    } catch (erro) {
      alert('Não foi possível consultar a previsão. Verifique a internet.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/bomdiabrasil.png')}
        style={styles.logo}
      />

      <Text style={styles.titulo}>
        Previsão do Tempo
      </Text>

      <Text style={styles.subtitulo}>
        Consulte o clima da sua cidade
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite uma cidade"
        value={cidade}
        onChangeText={setCidade}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={buscarCidade}
        disabled={carregando}
      >
        {carregando ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.textoBotao}>
            CONSULTAR
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF6FF',
    justifyContent: 'center',
    padding: 20,
  },

  logo: {
    width: 320,
    height: 180,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 10,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0057B8',
  },

  subtitulo: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
  },

  botao: {
    backgroundColor: '#009739',
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
  },

  textoBotao: {
    color: '#FFF',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});