import {
    StyleSheet,
    Text,
    View,
    SafeAreaView,
    ScrollView,
    Pressable,
    Image,
} from "react-native";
import React, { useState, useEffect, useCallback, useContext } from "react";
import { Feather, MaterialCommunityIcons, FontAwesome6, Entypo } from "@expo/vector-icons";
import axios from "axios";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserType } from "../../context/UserContext";
import { jwtDecode } from "jwt-decode";



const Home = () => {

    const [products, setProducts] = useState([]);
    const navigation = useNavigation();
    const { userId, setUserId } = useContext(UserType);
    const [seller, setSeller] = useState();


    useEffect(() => {
        fetchSeller();
        fetchUser();
    }, []);


    const fetchSeller = async () => {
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

    const fetchUser = async () => {
        const token = await AsyncStorage.getItem("authToken");
        const decodedToken = jwtDecode(token);
        const userId = decodedToken.userId;
        setUserId(userId);
    };


    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: "white",
            }}
        >
            <ScrollView>
                <View
                    style={{
                        backgroundColor: "#000033",
                        flexDirection: "column",
                        height: 280,
                    }}
                >
                    <View style={{ marginTop: 40, left: 15, flexDirection: "column" }}>
                        <View style={{ backgroundColor: "white", width: 12, height: 3, left: 2 }}></View>
                        <View style={{ backgroundColor: "white", width: 24, height: 3, marginTop: 3 }}></View>
                        <View style={{ backgroundColor: "white", width: 12, height: 3, marginTop: 3, left: 10 }}></View>
                    </View>
                    <View style={{ marginTop: 40, flexDirection: "row", justifyContent: "space-between", marginHorizontal: 16 }}>
                        <View>
                            <Text style={{ color: "white", fontSize: 24 }}>Hello {seller?.name} !</Text>
                        </View>

                        <View style={{}}>
                            <Image
                                style={{
                                }}
                                resizeMode="contain"
                                height={30}
                                width={50}
                                source={{
                                    uri: 'https://www.nicepng.com/png/full/128-1280406_view-user-icon-png-user-circle-icon-png.png',
                                }}
                            />

                        </View>
                    </View>
                </View>
                <View style={{ alignItems: "center", justifyContent: "center", marginTop: -70, backgroundColor: "white", borderRadius: 10, alignContent: "center", marginBottom: 10 }}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: "row", }}>
                        <Pressable
                            onPress={() => navigation.navigate("ReadProduct")}>
                            <View style={{ backgroundColor: "white", height: 90, width: 90, borderRadius: 20, elevation: 5, alignItems: "center", alignContent: "center", justifyContent: "center" }}>
                                <View style={{ alignItems: "center" }}>
                                    <Feather name="package" size={15} color="white" style={{ backgroundColor: "orange", padding: 15, borderRadius: 50, elevation: 5 }} />
                                    <Text style={{}}>Produk</Text>
                                </View>
                            </View>
                        </Pressable>
                        <View style={{ backgroundColor: "white", height: 90, width: 90, borderRadius: 20, elevation: 5, alignItems: "center", alignContent: "center", justifyContent: "center" }}>
                            <View style={{ alignItems: "center" }}>
                                <MaterialCommunityIcons name="account-group" size={15} color="white" style={{ backgroundColor: "blue", padding: 15, borderRadius: 70, elevation: 5 }} />
                                <Text>Pelanggan</Text>
                            </View>
                        </View>
                        <View style={{ backgroundColor: "white", height: 90, width: 90, borderRadius: 20, elevation: 5, alignItems: "center", alignContent: "center", justifyContent: "center" }}>
                            <View style={{ alignItems: "center" }}>
                                <FontAwesome6 name="sack-dollar" size={15} color="white" style={{ backgroundColor: "green", padding: 15, borderRadius: 90, elevation: 5 }} />
                                <Text>Pendapatan</Text>
                            </View>
                        </View>
                        <View style={{ backgroundColor: "white", height: 90, width: 90, borderRadius: 20, elevation: 5, alignItems: "center", alignContent: "center", justifyContent: "center" }}>
                            <View style={{ alignItems: "center" }}>
                                <Entypo name="bar-graph" size={15} color="white" style={{ backgroundColor: "#990099", padding: 15, borderRadius: 90, elevation: 5 }} />
                                <Text>Statistik</Text>
                            </View>
                        </View>
                    </ScrollView>
                </View>
                <View>

                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

export default Home;

const styles = StyleSheet.create({});