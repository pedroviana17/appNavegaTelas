import React from "react";
import { StyleSheet, Text, View, Button } from "react-native";

export default function Tela06({navigation}){
    return(
        <View style={styles.container}>
        <Text style={styles.texto}>Aula de C# </Text>
          <View style={styles.fundo}>
         
                      <Text style={styles.texto2}>1° Use Tipagem Implícita (var)</Text>
                      <Text style={styles.texto2}>2° Aproveite String Interpolation </Text>
                      <Text style={styles.texto2}>3° Use Null-Coalescing (?? e ??=)</Text>
                      <Text style={styles.texto2}>4° Use Operador Null-Conditional (?.)</Text>
                      <Text style={styles.texto2}>5° Simplifique com Pattern Matching</Text>
                      <Text style={styles.texto2}>6° Implemente a Declaração using</Text>
                      <Text style={styles.texto2}>7° Prefira Tuplas para Retornos Múltiplos</Text>
                      <Text style={styles.texto2}>8° Use Métodos de Extensão (LINQ)</Text>
                      <Text style={styles.texto2}>9° Use Auto-Implemented Properties</Text>
                      <Text style={styles.texto2}>10° Aproveite Métodos Assíncronos (async/await)</Text>

          </View>
            <Text> Tela6 </Text>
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
  }
})