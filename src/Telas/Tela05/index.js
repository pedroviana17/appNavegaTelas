import React from "react";
import { StyleSheet, Text, View, Button, TouchableOpacity} from "react-native";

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