import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BotaoPrincipal({ titulo, onPress }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress}>
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#009739',
    padding: 15,
    borderRadius: 10,
    marginTop: 6,
  },
  texto: { color: '#FFF', textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
});