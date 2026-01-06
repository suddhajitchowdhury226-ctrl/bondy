import React from 'react';
import { StatusBar } from 'expo-status-bar';

import LoginScreen from './src/screens/LoginScreen';
import MeetNewPeopleScreen from './src/screens/MeetNewPeopleScreen';
import PhoneVerificationScreen from './src/screens/PhoneVerificationScreen';
import OTPVerificationScreen from './src/screens/OTPVerificationScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import BondyHomeScreen from './src/screens/BondyHomeScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
        />
        <Stack.Screen 
          name="MeetNewPeople" 
          component={MeetNewPeopleScreen}
        />
        <Stack.Screen 
          name="PhoneVerification" 
          component={PhoneVerificationScreen}
        />
        <Stack.Screen 
          name="OTPVerification" 
          component={OTPVerificationScreen}
        />
        <Stack.Screen 
          name="Notifications" 
          component={NotificationsScreen}
        />
        <Stack.Screen 
          name="BondyHome" 
          component={BondyHomeScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;