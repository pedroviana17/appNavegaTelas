import React from "react";
import { StyleSheet, Text, View, Button, TextInput, TouchableOpacity } from "react-native";

export default function Tela01({navigation}){
    return(
        <View style={styles.container}>



<View style={styles.cadastro}>
<Text
style={styles.texto2}



>Cadastro</Text>



            <TextInput
            style={styles.caixa}
            placeholder="Digite seu email: "

            
            ></TextInput>

             <TextInput
            style={styles.caixa}
            placeholder="Nome completo: "
            ></TextInput>

             <TextInput
            style={styles.caixa}
            placeholder="Telefone:"
            ></TextInput>

               <TextInput
            style={styles.caixa}
            placeholder="Senha:"
            secureTextEntry={true}
            ></TextInput>

                    <TextInput
            style={styles.caixa}
            placeholder="Confirme sua senha:"
            secureTextEntry={true}
            ></TextInput>
            
            </View>
             <TouchableOpacity 
              style={styles.caixinha} 
              onPress={() => navigation.navigate('Tela02')}
            ><Text style={styles.textobotao}>Ir para Aula</Text></TouchableOpacity>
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
  caixa: {
    backgroundColor: '#ffffffff',
    borderRadius: 7,
    height: 47,
    width: 277,
    marginBottom: 7,
  },
  texto1: {
    textAlign: 'center',
  },
  texto2: {
    textAlign: 'center',
    fontFamily: 'The New Roman',
    fontSize: 27,
  },
  cadastro: {
    backgroundColor: '#A65D43',
    borderRadius: 7,
    height: 307,
    width: 307,
    alignItems: 'center',
    justifyContent: 'center',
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