import React from "react";
import { StyleSheet, Text, View, Button } from "react-native";

export default function Tela03({navigation}){
    return(
        <View style={styles.container}>
          <Text style={styles.texto}>Dicas de JavaScript</Text>
          <View style={styles.fundo}>
           <Text style={styles.texto2}>1° Use const e let</Text>
           <Text style={styles.texto2}>2° Compare com ===</Text>
           <Text style={styles.texto2}>3° Use Arrow Functions</Text>
           <Text style={styles.texto2}>4° Aplique Template Literals</Text>
           <Text style={styles.texto2}>5° Use Desestruturação</Text>
           <Text style={styles.texto2}>6° Defina Valores Padrão</Text>
           <Text style={styles.texto2}>7° Use Operador Spread</Text>
           <Text style={styles.texto2}>8° Prefira Métodos de Array</Text>
           <Text style={styles.texto2}>9° Use Optional Chaining</Text>
           <Text style={styles.texto2}>10° Use Async/Await</Text>

          </View>
            <Button
            title="Voltar ao menu"
            onPress={() => navigation.navigate('Tela02')}
            >

            </Button>
        </View>
    )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#bff1f7ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fundo:{
    height:277,
    width:277,
    borderWidth:5,
    borderRadius:7,
    backgroundColor: '#ffffffff',
    borderColor: '#9cd6f1',
    marginBottom:7,
  },
  texto:{
    fontSize: 27,
    alignItems: 'center',
    fontFamily: 'Monoespace'
  },
  texto2:{
   fontSize: 17,
   gap: 2,

  
  }

})