import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaViewBase, TextInput, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <Text style={{ fontSize: 30, fontWeight: 'bold', position: 'absolute', top: '120', color: '#5B3DBA' }}>CADASTRE-SE</Text>
      <View style={styles.cardCadastro}>
        <Text style={styles.label}>Nome:</Text>
        <TextInput style={styles.input} placeholder='Digite seu nome' keyboardType='default'></TextInput>

        <Text style={styles.label}>Email:</Text>
        <TextInput style={styles.input} placeholder='Digite seu email' keyboardType='email-address'></TextInput>

        <Text style={styles.label}>Telefone:</Text>
        <TextInput style={styles.input} placeholder='Digite seu telefone' keyboardType='phone-pad'></TextInput>

        <Text style={styles.label}>Data de nascimento:</Text>
        <TextInput style={styles.input} placeholder='DD/MM/AAAA'></TextInput>
        <Pressable style={styles.button}><Text style={{
          color: '#ffffff',
          textAlign: 'center',
        }} onPress={() => {
          Alert.alert('Cadastro', 'Dados salvos com sucesso!');
        }}>Salvar</Text></Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3EEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardCadastro: {
    width: '95%',
    height: '50%',
    borderColor: '#FFFFFF',
    backgroundColor: '#D6C7FF',
    borderWidth: 1.5,
    borderRadius: 20,
    elevation: 6,
    justifyContent: 'center',
    alignItems: 'center'
  },
  input: {
    marginBottom: 20,
    width: '90%',
    backgroundColor: '#FAF8FF',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#b9a0ff',
    color: '#343434',
  },
  label: {
    color: '#343434',
    alignSelf: 'flex-start',
    marginLeft: 25,
    fontSize: 16,
    marginBottom: 2,
  },
  button: {
    backgroundColor: '#6C4ED9',
    padding: 10,
    borderRadius: 10,
    width: '20%',
  }
});
