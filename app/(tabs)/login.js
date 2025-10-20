import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Image, ActivityIndicator, Picker } from 'react-native';
import { useRouter } from 'expo-router';
import logo from '../assets/miranda.png';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loja, setLoja] = useState('artur'); // padrão Artur
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Erro', 'Preencha usuário e senha');
      return;
    }

    setLoading(true);

    try {
      const url =
        loja === 'artur'
          ? 'http://177.11.40.8/loja-artur/login_mobile.php'
          : 'http://177.11.40.8/loja-limeira/login_mobile.php';

      const formData = new FormData();
      formData.append('usuario', username);
      formData.append('senha', password);

      const res = await fetch(url, {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });

      // Se o login redirecionar para dashboard
      if (res.url.includes('dashboard.php')) {
        const route = loja === 'artur' ? '/(tabs)/lojaArtur' : '/(tabs)/lojaLimeira';
        router.replace(route);
      } else {
        Alert.alert('Erro', 'Usuário ou senha inválidos');
      }
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível conectar');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} resizeMode="contain" />

      <TextInput
        placeholder="Usuário"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />
      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <View style={styles.pickerContainer}>
        <Text>Escolha a loja:</Text>
        <Picker
          selectedValue={loja}
          style={{ height: 50, width: 200 }}
          onValueChange={(itemValue) => setLoja(itemValue)}
        >
          <Picker.Item label="Loja Artur" value="artur" />
          <Picker.Item label="Loja Limeira" value="limeira" />
        </Picker>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" />
      ) : (
        <Button title="Entrar" onPress={handleLogin} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20, backgroundColor:'#fff' },
  logo: { width:200, height:120, marginBottom:30 },
  input: { width:'100%', height:50, borderWidth:1, borderColor:'#ccc', borderRadius:8, marginBottom:15, paddingHorizontal:10 },
  pickerContainer: { marginVertical:15, alignItems:'center' },
});
