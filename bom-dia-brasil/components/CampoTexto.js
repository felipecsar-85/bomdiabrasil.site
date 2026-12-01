import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function CampoTexto({ rotulo, erro, ...props }) {
  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <TextInput
        style={[styles.input, erro ? styles.inputErro : null]}
        placeholderTextColor="#999"
        {...props}
      />
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 14 },
  rotulo: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 6 },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  inputErro: { borderColor: '#D32F2F' },
  erro: { color: '#D32F2F', fontSize: 13, marginTop: 4 },
});