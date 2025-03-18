import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import AddTaskScreen from './screens/AddTaskScreen';
import LoginScreen from './components/loginScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HomeScreen">
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{ headerShown: false }} // Hide header if desired
        />

        <Stack.Screen 
        name='LoginScreen' 
        component={LoginScreen} 
        options={{ headerShown: false }} 
        />

        <Stack.Screen
          name="AddTaskScreen"
          component={AddTaskScreen}
          options={{ title: 'Add a New Task' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
