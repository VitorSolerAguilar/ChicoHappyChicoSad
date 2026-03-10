import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity, Button} from 'react-native';

import chicoSad from './assets/chico-sad.jpg';
import chicoHappy from './assets/chico-happy.jpg';
import { useState } from 'react';

export default function App() {
  const [isHappy, setIsHappy] = useState(false)
  const [count, setCount] = useState(0)


  function handleMood(){
    setIsHappy(prev => !prev)
  }
  function clickCount(){
    setCount(count + 1)
  }

  return (
    <View style={[styles.container, {backgroundColor: isHappy ? 'gray' : 'black'}]}>
            
      <TouchableOpacity onPress={() => {handleMood(), clickCount()}}>
        <Image source={isHappy ? chicoHappy : chicoSad} style={[{width: isHappy ? 300 : 200}, {height: isHappy ? 200 : 400}, {borderColor: isHappy ? 'purple' : 'green'}, {borderWidth:10}]}/>
      </TouchableOpacity>

      <Text style={styles.emojiStyle}>{isHappy ? "😊" : "😥"}</Text>

      <Text style={styles.fontes}>{count}</Text>

      <Button title={isHappy ? "Deixe triste" : "Deixe feliz"} onPress={()=> {handleMood(), clickCount()}}></Button>
      <Button title="zerar" onPress={() => setCount(0)}></Button>

      <Text style={styles.fontes}>{count > 10 ? "Pare imediatamente" : ""}</Text>
      <Text style={styles.fontes}>{isHappy ? "Seja feliz o quanto antes" : ""}</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageSizeHappy:{
    width:250,
    height: 250,
  },
  imageSizeSad:{
    width:100,
    height: 100,
  },
  emojiStyle:{
    fontSize: 40,
    marginVertical: 30,
  },
  fontes: {
    color: 'white',
    fontSize: 30
  }

});
