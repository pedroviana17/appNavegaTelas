import React from "react";
import { StyleSheet, Text, View, Button, TextInput } from "react-native";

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




            <Text
            style={styles.texto1}
            
            
            >Cadastro</Text>
            <Button
            title="Criar conta"
            onPress={() => navigation.navigate('Tela02')}
            >

            </Button>
            </View>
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
  caixa:{
    backgroundColor: "#ffffffff",
    borderRadius: 7,
    height: 47,
    width: 277,
    marginBottom: 7,
},
texto1:{
  textAlign:"center",

},
texto2:{
  textAlign:'center',
  fontFamily: 'The New Roman',
  fontSize: 27,
},
cadastro:{
  backgroundColor:"#92cfdfff",
  borderRadius:7,
  height:307,
  width:307,
  alignItems: "center",
}


})