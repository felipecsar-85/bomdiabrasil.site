import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Cabecalho from '../components/Cabecalho';
import funcionalidades from '../data/funcionalidades.json';

const tecnologias = ['React Native', 'Expo', 'React Navigation', 'Open-Meteo'];

export default function SobreScreen() {
  return (
    <FlatList
      style={styles.tela}
      contentContainerStyle={styles.conteudo}
      data={funcionalidades}
      keyExtractor={(item) => String(item.id)}
      ListHeaderComponent={
        <View>
          <Cabecalho titulo="Sobre o app" subtitulo="" />
          <Text style={styles.texto}>
            O Bom Dia Brasil mostra a previsão do tempo atual das cidades
            brasileiras, de forma rápida e simples.
          </Text>
          <Text style={styles.secao}>Funcionalidades</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>{item.titulo}</Text>
          <Text style={styles.cardTexto}>{item.descricao}</Text>
        </View>
      )}
      ListFooterComponent={
        <View>
          <Text style={styles.secao}>Tecnologias</Text>
          {tecnologias.map((tec, indice) => (
            <Text key={indice} style={styles.item}>
              • {tec}
            </Text>
          ))}
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#EAF6FF' },
  conteudo: { padding: 20 },
  texto: { fontSize: 16, color: '#333', lineHeight: 24 },
  secao: { fontSize: 18, fontWeight: 'bold', color: '#0057B8', marginTop: 20, marginBottom: 10 },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    elevation: 2,
  },
  cardTitulo: { fontSize: 16, fontWeight: 'bold', color: '#0057B8' },
  cardTexto: { fontSize: 14, color: '#555', marginTop: 4 },
  item: { fontSize: 16, color: '#333', marginBottom: 4 },
});