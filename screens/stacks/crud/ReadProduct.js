import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View, Platform } from 'react-native'
import React, { useState, useContext, useEffect } from 'react'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { UserType } from '../../../context/UserContext'
import SellerItem from '../../../components/product/SellerItem'
import axios from 'axios'
import { Ionicons } from '@expo/vector-icons'


const ReadProduct = () => {
    const [products, setProduct] = useState();
    const { userId, setUserId } = useContext(UserType);
    const [currentStep, setCurrentStep] = useState(0);
    const navigation = useNavigation();
    const [selectedOption, setSelectedOption] = useState("");


    useFocusEffect(
        React.useCallback(() => {
            fetchProduct();
        }, [])
    )

    useEffect(() => {
        fetchProduct();
    }, [])
    const fetchProduct = async () => {
        try {
            const response = await axios.get(
                `http://192.168.43.185:8002/products/${userId}`
            );
            const { products } = response.data;

            setProduct(products);
        } catch (error) {
            console.log("error", error);
        }
    };

    console.log("produk user", products)


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
            <View style={{
                marginTop: Platform.OS === 'android' ? 20 : 0,
                paddingTop: Platform.OS === "android" ? 20 : 0,
                backgroundColor: "#000033",
            }}>
                <View style={{ width: 40 }}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back-sharp" size={28} color="white" style={{ left: 10, marginBottom: 10 }} />
                    </Pressable>
                </View>
                <View style={{ width: 40 }}>
                    <Text>{ }</Text>
                </View>
                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: 5,
                        position: "absolute",
                        paddingTop: 50
                    }}
                >
                    <ScrollView horizontal style={{}}>
                        <View style={{ flexDirection: "row", flex: 1, marginHorizontal: 20, gap: 15 }}>
                            <View style={{}}>
                                <Pressable
                                    onPress={() => setCurrentStep(0)}>
                                    {currentStep == 0 ? (
                                        <View style={{}}>
                                            <Text style={{ fontWeight: 500, color: "white", marginHorizontal: 8 }}>Produk saya</Text>
                                        </View>
                                    ) : (
                                        <View style={{}}>
                                            <Text style={{ fontWeight: 500, color: "rgba(255, 255, 255, 0.6)", marginHorizontal: 8 }}>Produk saya</Text>
                                        </View>
                                    )}
                                </Pressable>
                                <View style={{ marginTop: 6 }}>
                                    {currentStep == 0 && (
                                        <View style={{ borderBottomColor: "#000033", borderBottomWidth: 3, borderRadius: 2 }}>
                                        </View>
                                    )}
                                </View>
                            </View>
                            <View style={{}}>
                                <Pressable
                                    onPress={() => setCurrentStep(1)}>
                                    {currentStep == 1 ? (
                                        <View style={{}}>
                                            <Text style={{ fontWeight: 500, color: "white", marginHorizontal: 8 }}>Produk terjual</Text>
                                        </View>
                                    ) : (
                                        <View style={{}}>
                                            <Text style={{ fontWeight: 500, color: "rgba(255, 255, 255, 0.6)", marginHorizontal: 8 }}>Produk terjual</Text>
                                        </View>
                                    )}
                                </Pressable>
                                <View style={{ marginTop: 6 }}>
                                    {currentStep == 1 && (
                                        <View style={{ borderBottomColor: "#000033", borderBottomWidth: 3, borderRadius: 2 }}>
                                        </View>
                                    )}
                                </View>
                            </View>
                            <View style={{}}>
                                <Pressable
                                    onPress={() => setCurrentStep(2)}>
                                    {currentStep == 2 ? (
                                        <View style={{}}>
                                            <Text style={{ fontWeight: 500, color: "white", marginHorizontal: 8 }}>Produk terlaris</Text>
                                        </View>
                                    ) : (
                                        <View style={{}}>
                                            <Text style={{ fontWeight: 500, color: "rgba(255, 255, 255, 0.6)", marginHorizontal: 8 }}>Produk terlaris</Text>
                                        </View>
                                    )}
                                </Pressable>
                                <View style={{ marginTop: 6 }}>
                                    {currentStep == 2 && (
                                        <View style={{ borderBottomColor: "#000033", borderBottomWidth: 3, borderRadius: 2 }}>
                                        </View>
                                    )}
                                </View>
                            </View>

                        </View>
                    </ScrollView>
                </View>

            </View>

            {/* Navigasi */}

            {currentStep == 0 && (
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={{ bottom: 50, marginTop: 55 }}>
                        {products && products.map((item) => (
                            <SellerItem key={item._id} item={item} />
                        ))}
                    </View>
                </ScrollView>

            )}

            {currentStep == 1 && (
                <View style={{ marginHorizontal: 20, flex: 1, bottom: 50, marginTop: 50 }}>
                </View>
            )}

            {currentStep == 2 && (
                <View style={{ marginHorizontal: 20, flex: 1, bottom: 50, marginTop: 50 }}>
                </View>
            )}

            {currentStep === 3 && selectedOption === "cash" && (
                <View style={{ marginHorizontal: 20 }}>
                </View>
            )}
            {/* End */}
            <View>
                <Pressable
                    onPress={() => navigation.navigate("CreateProduct")}
                    style={{
                        backgroundColor: "#000033",
                        height: 50,
                        width: "100%",
                        justifyContent: "center",
                        alignItems: "center",
                        flexDirection: "row",
                        position: "absolute",
                        bottom: 4,
                    }}
                >
                    <Text style={{ fontSize: 30, fontWeight: "600", color: "white" }}>  +  </Text>
                    <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }}>  Produk Baru  </Text>

                </Pressable>
            </View>
        </SafeAreaView>
    )
}

export default ReadProduct

const styles = StyleSheet.create({})