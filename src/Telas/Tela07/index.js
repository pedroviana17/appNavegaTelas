import React from "react";
import { StyleSheet, Text, View, Button } from "react-native";

export default function Tela07({navigation}){
    return(
        <View style={styles.container}>
            <Text> Tela3 </Text>
            <Button
            title="Ir para a aula de JavaScript"
            onPress={() => navigation.navigate('Tela02')}
            >

            </Button>
        </View>
    )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
})