import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Principal from './src/Telas/Principal/index.js';
import Tela01 from './src/Telas/Tela01/index.js';
import Tela02 from './src/Telas/Tela02/index.js';
import Tela03 from './src/Telas/Tela03/index.js';
import Tela04 from './src/Telas/Tela04/index.js';
import Tela05 from './src/Telas/Tela05/index.js';
import Tela06 from './src/Telas/Tela06/index.js';
import Tela07 from './src/Telas/Tela07/index.js';

import{Ionicons} from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

function Tabs(){
  return(
    <Tab.Navigator
    screenOptions={({route}) => ({
      tabBarIcon: ({focused, color, size}) =>{

   
        let iconName;
        color= 'rgba(144, 214, 255, 1)'
        size = 27
        if (route.name === 'Tela01') {
          iconName = focused
            ? 'bed-outline' 
            : 'logo-javascript'
            
        }else if (route.name === 'Tela02') {
          iconName = focused ? 'logo-react' : 'logo-python'  ;
        }
        
        return <Ionicons name={iconName} size={size} color={color} />;
      },
    })}
    tabBarOptions={{
      labelStyle: {
        fontSize: 12},
      activeTintColor: '#3f64c7',
      inactiveTintColor: 'gray',      
    }}    

    
    
    >
        <Tab.Screen
        name='Tela01' component={Tela01}></Tab.Screen>
        <Tab.Screen
        name='Tela02' component={Tela02}></Tab.Screen>
        
        
       
    </Tab.Navigator>
  )
}



export default function App() {
  const Stack = createStackNavigator();
  return (
    <NavigationContainer>

      <Stack.Navigator initialRouteName='Principal'>
        
        
        <Stack.Screen
        
        name ='Tela01'
        component={Tabs}
        options={{
          title: 'Aplicativo do Pedro',
          headerStyle:{
            backgroundColor:"#F4EFE6"
          },
          headerTintColor: '#A65D43',
          headerShow: true
        }}
        
        ></Stack.Screen>

        <Stack.Screen
        
        name='Tela02' component={Tela02}
        options={{
          title: 'Aplicativo do Pedro',
          headerStyle:{
            backgroundColor:"#5cb7efff"
          },
          headerTintColor: '#FFF',
          headerShow: true
        }}
        
        ></Stack.Screen>

         <Stack.Screen
        
        name='Tela03' component={Tela03}
        options={{
          title: 'Aplicativo do Pedro',
          headerStyle:{
            backgroundColor:"#5cb7efff"
          },
          headerTintColor: '#FFF',
          headerShow: true
        }}
        
        ></Stack.Screen>


        <Stack.Screen
        
        name='Tela04' component={Tela04}
        options={{
          title: 'Aplicativo do Pedro',
          headerStyle:{
            backgroundColor:"#5cb7efff"
          },
          headerTintColor: '#FFF',
          headerShow: true
        }}
        
        ></Stack.Screen>


        <Stack.Screen
        
        name='Tela05' component={Tela05}
        options={{
          title: 'Aplicativo do Pedro',
          headerStyle:{
            backgroundColor:"#5cb7efff"
          },
          headerTintColor: '#FFF',
          headerShow: true
        }}
        
        ></Stack.Screen>

          <Stack.Screen
        
        name='Tela06' component={Tela06}
        options={{
          title: 'Aplicativo do Pedro',
          headerStyle:{
            backgroundColor:"#5cb7efff"
          },
          headerTintColor: '#FFF',
          headerShow: true
        }}
        
        ></Stack.Screen>

          <Stack.Screen
        
        name='Tela07
      ' component={Tela07
        
        }
        options={{
          title: 'Aplicativo do Pedro',
          headerStyle:{
            backgroundColor:"#5cb7efff"
          },
          headerTintColor: '#FFF',
          headerShow: true
        }}
        
        ></Stack.Screen>
          
 
          
       
            <Stack.Screen
        
        name='Principal' component={Principal} options={{headerShown: false}}>
          
        </Stack.Screen>


      </Stack.Navigator>
    </NavigationContainer>
    
    
  );
}

