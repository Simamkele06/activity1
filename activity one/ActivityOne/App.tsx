import { NavigationContainer } from '@react-navigation/native';
import { StyleSheet, Text, TextInput, View , Button, Image  } from 'react-native';
import { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';



const Stack = createNativeStackNavigator();
export default function App() {

 return(

   <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name='Home'component={MainScreen}/>
      <Stack.Screen name='ViewDitails'component={ViewDetails}/>
    </Stack.Navigator>
   </NavigationContainer>

 );
};

function MainScreen({navigation}){
 const [Name,setName]=useState('')
 const [Surname,setSurname]= useState('')
 console.log("App Starting up")


  return (
    
    <View>

      <View style={styles.mainPicture} >


        <Image style={styles.ImageSize}
         source={require('./img/Reanative.png')}/>
      </View>
      <Text style={styles.welcomeText}> welcome your React App!</Text>
      <View style={StyleSheet.InputFlex}>
      <Text style={styles.HeadingText}>Enter Name:</Text>
      <TextInput style={styles.InputBoxs} 
                placeholder="First Name"
                onChangeText={newText=>setName(newText)}
                
                />
      </View>
      <Text style={styles.HeadingText}>Enter Surname:</Text>
      <TextInput style={styles.InputBoxs}
               placeholder="Surname"
               onChangeText={newText=>setSurname(newText)}

              />
      <Button title='Add User' 
              onPress={()=>{
               navigation.navigate('ViewDetails')
              console.log("The user name is:" + Name + "Surname" + Surname)}}
                
              />
    </View>
    

  );
}
function ViewDetails() {
  return(
    <View style= {{flex:1,alignItems:'center',justifyContent:'center'}}>
    <Text>Name :### Surname:###</Text>
    </View>
  );
};
const styles = StyleSheet.create({
   welcomeText:{
    paddingTop:40,
    color:"purple",
    fontWeight:'bold',
    fontSize: 28,
    textAlign: 'center'
   },
   ImageSize:{
      width:350,
      height:350

   },
   mainPicture:{
    paddingTop:40,
    justifyContent:'center',
    alignItems:'center'

   },
   InputFlex:{
    flexDirection:'row',
    marginTop: 30,
    justifyContent:'space-around'
   },

  InputBoxs:{
    fontSize : 40,
    backgroundColor: 'lightblue',
    width:150,

  },

  HeadingText:{
    fontSize:32
  },
  
});
