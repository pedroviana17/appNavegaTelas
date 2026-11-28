import React from "react";
import { StyleSheet, Text, View, Button } from "react-native";

export default function Tela05({navigation}){
    return(
        <View style={styles.container}>
            <Text style={styles.texto}>Aula de CSS</Text>
          <View style={styles.fundo}>
         
                      <Text style={styles.texto2}>1° Use CSS Variables (Variáveis)</Text>
                      <Text style={styles.texto2}>2° Domine o Flexbox</Text>
                      <Text style={styles.texto2}>3° Use CSS Grid para Layouts</Text>
                      <Text style={styles.texto2}>4° Prefira Unidades Relativas (rem/em)</Text>
                      <Text style={styles.texto2}>5° Use box-sizing: border-box;</Text>
                      <Text style={styles.texto2}>6° Aproveite o CSS Nesting (Aninhamento)</Text>
                      <Text style={styles.texto2}>7° Não copie de IA 👏</Text>
                      <Text style={styles.texto2}>8° Use gap em Vez de Margens</Text>
                      <Text style={styles.texto2}>9° Use Propriedades Lógicas</Text>
                      <Text style={styles.texto2}>10° Não se esqueça, um bom css vem das cores 👍, cores são tudo 👍</Text>

          </View>
            <Text> Tela5 </Text>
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