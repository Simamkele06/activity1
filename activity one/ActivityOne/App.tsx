import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View , Button, Image  } from 'react-native';

export default function App() {
  return (
    <View>

      <View>
        <Image source={require('./img/Reanative.png')}/>
      </View>
      <Text style={styles.welcomeText}> welcome your React App!</Text>
      <Text>Enter Name:</Text>
      <TextInput placeholder="First Name"/>
      <Text>Enter Surname:</Text>
      <TextInput placeholder="Surname"/>
      <Button title='Add User'/>
    </View>
  );
}

const styles = StyleSheet.create({
   welcomeText:{
    paddingTop:40,
    color:"purple",
    fontWeight:'bold',
    fontSize: 28,
    textAlign: 'center'
   }
  
});
