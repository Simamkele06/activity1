import { StyleSheet, Text, TextInput, View, ScrollView, SafeAreaView,Image } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "Pink" }}>
      <View style={styles.container}>
        <ScrollView style={{ flex: 1 }}>
          <Text style={styles.title}>Ncumollwam</Text>
          <Text style={styles.subTitle}>Favourite Movie: need for speed</Text>
          {/* This is adding a local image*/}
            <Image source={require("./assets/Movie-Poster.jpg")} 
            resizeMode="contain"
            style={{width:200,height:300,margin:20}}

            />
            
        
          <Text style={styles.heading}>Favourite Director</Text>

          <Text style={styles.subTitle}>Christopher Nolan</Text>

          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="black"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="black"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="black"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="black"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="black"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="black"
          />
          {/*This is adding a online image*/}
          <Image source={{ uri: "https://thumbs.dreamstime.com/b/scott-waugh-los-angeles-ca-march-director-u-s-premiere-his-movie-need-speed-tcl-chinese-theatre-hollywood-45277310.jpg"}}
            resizeMode="contain"
            style={{width:200,height:300,margin:20}}
            
           />

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "pink",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 64,
    color: "black",
    fontStyle: "italic",
    fontWeight: "bold",
    marginTop: 20,
  },
  subTitle: {
    fontSize: 30,
    color: "white",
    fontWeight: "bold",
    marginTop: 10,
  },
  heading: {
    fontSize: 48,
    fontStyle: "normal",
    color: "red",
    fontWeight: "800",
    marginTop: 30,
    marginBottom: 30,
  },
  textinputstyle: {
    height: 50,
    fontSize: 24,
    borderWidth: 3,
    borderColor: "white",
    color: "white",
    paddingHorizontal: 10,
    marginTop: 30,
    marginBottom: 10,
    width: "100%",
    borderRadius: 8,
  },
});
