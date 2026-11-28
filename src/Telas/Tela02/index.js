import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function Tela02({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Nossos cursos</Text>
            
  
            <View style={styles.grade}>
            
                <TouchableOpacity 
                    style={styles.caixinha} 
                    onPress={() => navigation.navigate('Tela03')}
                >
                    <Text style={styles.textobotao}>Javascript</Text>
                </TouchableOpacity>

              
                <TouchableOpacity 
                    style={styles.caixinha} 
                    onPress={() => navigation.navigate('Tela04')}
                >
                    <Text style={styles.textobotao}>Phyton</Text>
                </TouchableOpacity>

             
                <TouchableOpacity 
                    style={styles.caixinha} 
                    onPress={() => navigation.navigate('Tela05')}
                >
                    <Text style={styles.textobotao}>CSS</Text>
                </TouchableOpacity>
               
              
                <TouchableOpacity 
                    style={styles.caixinha} 
                    placeholder = "JavaScript"
                    onPress={() => navigation.navigate('Tela06')}
                >
                    <Text style={styles.textobotao}>C#</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#bff1f7ff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    titulo: {
        fontSize: 27,
        fontWeight: 'bold',
        marginBottom: 7,
        fontFamily: 'Monoespace',
    },
   
    grade: {
        width: "80%",
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 15, 
    },
    caixinha: {
        height: 100,
        width: 127, 
        borderWidth: 7,
        borderColor: "#85c9f7ff",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 7,
        backgroundColor: '#9fe0faff',

        
    },
    textobotao: {
        color: "#527d85ff",
        fontWeight: "bold",
        alignItems: 'flex-end'
    },

});