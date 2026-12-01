import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Cabecalho from '../components/Cabecalho';
import CampoTexto from '../components/CampoTexto';
import BotaoPrincipal from '../components/BotaoPrincipal';

export default function LoginScreen({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});

  const validar = () => {
    const novosErros = {};

    if (!usuario.trim()) {
      novosErros.usuario = 'Informe seu nome ou e-mail.';
    }

    if (!senha) {
      novosErros.senha = 'Informe a senha.';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const entrar = () => {
    if (!validar()) return;
    navigation.replace('Principal');
  };

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <Cabecalho titulo="Bom Dia Brasil" subtitulo="Entre para consultar o clima" />

      <CampoTexto
        rotulo="Nome ou e-mail"
        placeholder="Digite seu usuário"
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
        erro={erros.usuario}
      />

      <CampoTexto
        rotulo="Senha"
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        autoCapitalize="none"
        erro={erros.senha}
      />

      <BotaoPrincipal titulo="ENTRAR" onPress={entrar} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#EAF6FF' },
  conteudo: { flexGrow: 1, justifyContent: 'center', padding: 20 },
});