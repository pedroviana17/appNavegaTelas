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
        backgroundColor: '#F4EFE6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    titulo: {
        fontSize: 27,
        fontWeight: 'bold',
        marginBottom: 7,
        fontFamily: 'Monospace',
        color: '#6B4939',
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
        borderColor: '#D8BBA3',
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 7,
        backgroundColor: '#EBD8C5',
    },
    textobotao: {
        color: '#8C513B',
        fontWeight: 'bold',
        textAlign: 'center',
    },
});