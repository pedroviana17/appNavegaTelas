import React from "react";
import { StyleSheet, Text, View, Button } from "react-native";

export default function Tela04({navigation}){
    return(
        <View style={styles.container}>
          <Text style={styles.texto}>Aula de Phyton</Text>
          <View style={styles.fundo}>
           
           <Text style={styles.texto2}>1° Siga o PEP 8</Text>
                      <Text style={styles.texto2}>2° Use List Comprehensions </Text>
                      <Text style={styles.texto2}>3° Use f-Strings </Text>
                      <Text style={styles.texto2}>4° Desestruture Valores (Unpacking) </Text>
                      <Text style={styles.texto2}>5° Use o Gerenciador de Contexto (with)Abra</Text>
                      <Text style={styles.texto2}>6° Defina Valores Padrão em Funções </Text>
                      <Text style={styles.texto2}>7° Aproveite o Operador Walrus (:=)</Text>
                      <Text style={styles.texto2}>8° Itere com enumerate() </Text>
                      <Text style={styles.texto2}>9° Use Dicionários com .get()</Text>
                      <Text style={styles.texto2}>10° print("Hello world")</Text>

          </View>
            <Text> Tela4 </Text>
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
    fontSize:15,
  }

})