import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
} from "react-native";
import React, { useLayoutEffect, useEffect, useContext, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { UserType } from "../../context/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import { Ionicons } from "@expo/vector-icons";
import { Feather } from '@expo/vector-icons';
const Account = () => {
  const { userId, setUserId } = useContext(UserType);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  const [seller, setSeller] = useState();

  useEffect(() => {
    const fetchUser = async () => {
      const token = await AsyncStorage.getItem("authToken");
      const decodedToken = jwtDecode(token);
      const userId = decodedToken.userId;
      setUserId(userId);
    };

    fetchUser();
  }, []);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get(
          `http://192.168.43.185:8002/profile/${userId}`
        );
        const { seller } = response.data;
        setSeller(seller);
      } catch (error) {
        console.log("error", error);
      }
    };

    fetchUserProfile();
  }, []);
  const logout = () => {
    clearAuthToken();
  };
  const clearAuthToken = async () => {
    await AsyncStorage.removeItem("authToken");
    console.log("auth token cleared");
    navigation.replace("Login");
  };
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          `http://192.168.43.185:8002/orders/${userId}`
        );
        const orders = response.data.orders;
        setOrders(orders);

        setLoading(false);
      } catch (error) {
        console.log("error", error);
      }
    };

    fetchOrders();
  }, []);
  return (
<ScrollView style={{ flex: 1 }}>
      <View style={{ marginTop: 10 }}>
        <View style={{ alignItems: "flex-end", paddingRight: 10, marginBottom: 20 }}>
        <Feather onPress={logout} name="log-out" size={24} color="black" />
        </View>
        <View style={{ alignItems: "center", borderBottomWidth: 3, borderColor: "#E0E0E0" }}>
          <View style={{ width: 80, height: 80, resizeMode: "contain", borderRadius: 50, backgroundColor: "gray", alignItems: 'center', alignContent: "center", justifyContent: "center", marginBottom: 10 }}>
            <Ionicons name="person-sharp" size={40} color="white" />
          </View>
          <Text style={{alignItems: "center", fontSize: 14, fontWeight: "600" }}>
            {seller?.name || null}
          </Text>
        </View>
      </View>

    </ScrollView>
  );
};

export default Account;

const styles = StyleSheet.create({

});