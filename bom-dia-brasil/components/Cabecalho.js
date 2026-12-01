import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Cabecalho({ titulo, subtitulo }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/bomdiabrasil.png')}
        style={styles.logo}
      />
      <Text style={styles.titulo}>{titulo}</Text>
      {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginBottom: 20 },
  logo: { width: 260, height: 146, resizeMode: 'contain' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#0057B8', textAlign: 'center' },
  subtitulo: { fontSize: 15, color: '#555', textAlign: 'center', marginTop: 4 },
});