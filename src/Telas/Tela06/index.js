import React from "react";
import { StyleSheet, Text, View, Button, TouchableOpacity } from "react-native";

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
             <TouchableOpacity 
                         style={styles.caixinha} 
                        placeholder = "Menu"
                        onPress={() => navigation.navigate('Tela02')}
                    >
                      <Text style={styles.textobotao}>Voltar ao Menu</Text>
                      </TouchableOpacity>

         
        </View>
    )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4EFE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fundo: {
    height: 347,
    width: 307,
    borderWidth: 5,
    borderRadius: 7,
    backgroundColor: '#FFFFFF',
    borderColor: '#D8BBA3',
    marginBottom: 17,
    justifyContent: 'center',
    padding: 17,
    gap: 7,
  },
  texto: {
    fontSize: 27,
    textAlign: 'center',
    fontFamily: 'monospace',
    fontWeight: 'bold',
    color: '#8C513B',
    marginBottom: 17,
  },
  texto2: {
    fontSize: 15,
    color: '#6B4939',
  },
  caixinha: {
    backgroundColor: '#A65D43',
    width: 277,
    height: 37,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 7,
    marginTop: 27,
  },
  textobotao: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});