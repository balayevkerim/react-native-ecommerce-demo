import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import AuthStack from './AuthStack';
import BottomTabs from './BottomTabs';
import CheckoutScreen from '../screens/cart/CheckoutScreen';

const Stack = createStackNavigator();



const MainStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen options={{title:'Back'}} name="Tabs"  component={BottomTabs} />
      <Stack.Screen options={{headerShown:true}} name="CheckoutScreen" component={CheckoutScreen} />
    </Stack.Navigator>
  )
}

export default MainStack

const styles = StyleSheet.create({})