import React from "react";
import { StyleSheet, Text, View, Button, Image,TextInput } from "react-native";

export default function Principal({navigation}){
    return(
        <View style={styles.container}>
          <View>
            <View style={styles.simbolo}>
                <Text style={styles.letralogo}>E.</Text>
            </View>

          </View>
          <View>
         <Image
            source={require('../../../assets/Logo.png')}
            style={styles.imagem}
            resizeMode="contain"
            
            ></Image>
         
            <Text style={styles.nomelogo}>Educode</Text>
            <Text style={styles.subtitulo}>Solte Sua Imaginação | EduCode aonde a Criativadade e os Codiguinhos andam juntos</Text>

          </View>
             <View style={styles.areabotao}>
            <Button
            style={styles.botao}
            title="Começar seu progresso"
            onPress={() => navigation.navigate('Tela01')}
            >

            </Button>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#F4EFE6',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 27
  
},

imagem:{
    height:207,
    width:207,
    borderRadius: 17,
    marginBottom: 27,
    backgroundColor: '#F4EFE6',
    alignContent: 'center'
},
simbolo:{
width: 77,
height:77,
borderWidth:2,
borderColor: '#A65D43',
alignItems:'center',
justifyContent: 'center', 
borderRadius: 17,
transform: [{ rotate: '45deg' }],
padding: 27,
marginBottom: 27
},

  letralogo:{
  fontSize: 17,
  fontWeight: 'bold',
  color: "#A65D43", 
  transform: [{ rotate: '-45deg' }]

},

nomelogo:{
fontSize: 27,
fontWeight: 'bold',
letterSpacing: 2,
marginTop:27,
color: '#24231F'
},

subtitulo:{
    fontSize:13,
    color: '#786C60',
    textAlign: 'center',
    lineHeight: 27,
    marginTop:7
},

texto:{
    fontSize:27,
    justifyContent:'flex-start',
    fontStyle:'italic',
    fontFamily: 'JetBrains Mono , monospace',
    fontWeight: 'bold',
    marginBottom:22,
    color: '#0F172A',
    
}, 
 areabotao: {
        marginTop: 37,
        width: 247,
        borderRadius: 7,
        overflow: 'hidden'
 }



});