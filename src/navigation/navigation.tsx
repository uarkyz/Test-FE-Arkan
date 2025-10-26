// src/navigation/index.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

//screen
import HomeScreen from '../screen/Home/Index';
import AddNewScreen from '../screen/Home/AddNew/Index';
import EditEmployee from '../screen/Home/EditEmployee/Index';

const Stack = createNativeStackNavigator<any>();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="Home"
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddNew" component={AddNewScreen} />
        <Stack.Screen name="EditEmployee" component={EditEmployee} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
