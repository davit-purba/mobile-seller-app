import React, { useContext, useEffect, useState } from "react";
import { Text } from "react-native";
import { Entypo, AntDesign, Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";


import Login from "../screens/stacks/auth/Login";
import Register from "../screens/stacks/auth/Register";

import Home from "../screens/tabs/Home";
import Pesanan from "../screens/tabs/Pesanan";
import Account from "../screens/tabs/Account";

import CreateProduct from "../screens/stacks/crud/CreateProduct";
import ReadProduct from "../screens/stacks/crud/ReadProduct";
import UpdateProduct from "../screens/stacks/crud/UpdateProduct";

import InfoOrder from "../screens/detail/InfoOrder";


const StackNavigator = () => {

  const Stack = createNativeStackNavigator();
  const Tab = createBottomTabNavigator();

  function BottomTabs() {
    return (
      <Tab.Navigator>
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text style={{ color: focused ? '#000033' : 'black', fontSize: 12 }}>
                Beranda
              </Text>
            ),
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Entypo name="home" size={24} color="000033" />
              ) : (
                <AntDesign name="home" size={24} color="black" />
              ),
          }}
        />

        <Tab.Screen
          name="Pesanan"
          component={Pesanan}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text style={{ color: focused ? '000033' : 'black', fontSize: 12 }}>
                Pesanan
              </Text>
            ),
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Ionicons name="chatbox-ellipses" size={24} color="000033" />
              ) : (
                <Ionicons name="chatbox-ellipses-outline" size={24} color="black" />
              ),
          }}
        />

        <Tab.Screen
          name="Akun"
          component={Account}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text style={{ color: focused ? '000033' : 'black', fontSize: 12 }}>
                Akun
              </Text>
            ),
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Ionicons name="person" size={24} color="000033" />
              ) : (
                <Ionicons name="person-outline" size={24} color="black" />
              ),
          }}
        />

      </Tab.Navigator>
    );
  }
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Main"
          component={BottomTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="InfoOrder"
          component={InfoOrder}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ReadProduct"
          component={ReadProduct}
          options={{ headerShown: false, }}
        />
        <Stack.Screen
          name="CreateProduct"
          component={CreateProduct}
          options={{ headerShown: false, }}
        />
        <Stack.Screen
          name="UpdateProduct"
          component={UpdateProduct}
          options={{ headerShown: false, }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigator;
