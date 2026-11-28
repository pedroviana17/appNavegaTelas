import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
export default function Principal({navigation}){
    return(
        <View style={styles.container}>
          <View style={styles.arealogo}>
            <View style={styles.simbolo}>
                <Text style={styles.letralogo}>E</Text>
            </View>   
              <Text style={styles.nomelogo}>Educode</Text>

          </View>
          <View>
         {/*<Image
            source={require('../../../assets/Logo.png')}
            style={styles.imagem}
            resizeMode="contain"
            
            ></Image> */}
          <View style={styles.area}>
            <View style={styles.center}>
              <View style={styles.nomecenter}>
                <Text style={{fontSize: 47, color: '#D8C5A9', fontWeight: 'bold'}}>
                  {'</>'}
                </Text>
              </View>
            </View>
           </View>
         
            
            <Text style={styles.subtitulo}> EduCode aonde a criatividade se transforma</Text>
            

          </View>
             <View style={styles.areabotao}>
           <TouchableOpacity 
              style={styles.caixinha} 
              onPress={() => navigation.navigate('Tela01')}
              
            ><Text style={styles.textobotao}>Começar</Text>
            
            </TouchableOpacity>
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
width: 47,
height:47,
borderWidth:2,
borderColor: '#A65D43',
backgroundColor: '#A65D43',
borderRadius: 17,
justifyContent: 'center',
alignItems: 'center',
},


arealogo:{
  position: 'absolute',
  top: 27,
  left: 27,
   flexDirection:'row',
   alignItems: 'center',
  gap: 17

},
center:{
width: 177,
height: 177,
backgroundColor: '#A65D43',
borderRadius: 27,
alignItems: 'center',
justifyContent: 'center',


},
area:{
flex:2,
width: 477,
alignItems: 'center',
justifyContent: 'center'
},
nomecenter:{
justifyContent: 'center',
alignItems: 'center'
},



  letralogo:{
  fontSize: 17,
  fontWeight: 'bold',
  color: "#ffffffff", 
  
  

},

nomelogo:{
fontSize: 27,
fontWeight: 'bold',
letterSpacing: 2,
marginTop:27,
color: '#24231F',
transform:[{translateY: -17}]
},

subtitulo:{
    fontSize:13,
    color: '#786C60',
    textAlign: 'center',
    lineHeight: 27,
    marginTop:7,
    fontWeight: 'bold'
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
        width: 277,
        borderRadius: 7,
        overflow: 'hidden',
       
 }, 
 caixinha:{
  backgroundColor: '#A65D43',
  width: 277,
  height: 37,
  justifyContent: 'center',
  alignItems: 'center'
 },
 textobotao:{
  color: '#ffff',
  fontSize: 17,
  fontWeight: 'bold', 
  textAlign: 'center',
 
 }




});