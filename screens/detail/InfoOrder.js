import { StyleSheet, Text, View, Pressable, ScrollView, Alert, Image } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import React, { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { EvilIcons } from '@expo/vector-icons';
import axios from 'axios';

const InfoOrder = ({ route }) => {
    const { orderId, userId, shippingAddress, totalPrice, paymentMethod, confirmationSeller } = route.params;
    const navigation = useNavigation();
    const [dataProduct, setDataProduct] = useState([]);

    useEffect(() => {
        fetchProductById();
    }, []);


    const confirmationOrder = () => {
        const setConfirmation = {
            confirmationSeller: true
        };

        axios.put(`http://192.168.43.185:8002/order/${orderId}`, setConfirmation).then((response) => {
            Alert.alert("Berhasil konfirmasi pesanan")
            setTimeout(() => {
                navigation.goBack();
              }, 1000);
        })
        fetchProductById();
    }

    const CanceledOrder = () => {
        const setConfirmation = {
            confirmationSeller: false
        };

        axios.put(`http://192.168.43.185:8002/order/${orderId}`, setConfirmation).then((response) => {
            Alert.alert("Berhasil Membatalkan pesanan")
            setTimeout(() => {
                navigation.goBack();
              }, 1000);
        })
    }

    const fetchProductById = async () => {
        try {
            const response = await axios.get(`http://192.168.43.185:8002/product/${orderId}`)
            const { dataProduct } = response.data;
            setDataProduct(dataProduct);
        } catch (error) {
            Alert.alert("gagal", "gagal")
        }
    }
    console.log("produkOrderssss", dataProduct)

    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            <View style={{ paddingTop: 40, backgroundColor: "white", elevation: 2 }}>
                <View style={{}}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back-sharp" size={28} color="rgba(0, 0, 0, 0.5)" style={{ left: 10, marginBottom: 10 }} />
                    </Pressable>
                </View>
            </View>
            <ScrollView style={{}}>
                <View style={{ backgroundColor: "white", gap: 4, borderBottomWidth: 4, borderColor: "rgba(245, 40, 145, 0.04)" }}>
                    <View style={{ alignItems: 'center', backgroundColor: "#CCE5FF" }}>
                        <View style={{ flexDirection: 'row', alignItems: "center" }}>
                            <EvilIcons name="location" size={24} color="red" style={{}} />
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <Text style={{ fontWeight: "bold" }}>{shippingAddress.name}</Text>
                            <Text>  ({shippingAddress.noTelp})</Text>
                        </View>
                        <Text style={{ color: "rgba(0, 0, 0, 0.4)" }}> {shippingAddress.addressComplete}</Text>
                    </View>
                    <View>
                        {dataProduct._id && dataProduct.products.map((item) => (
                            <View
                            key={item?._id}
                            >
                                <View style={{
                                    flexDirection: "row", marginHorizontal: 20, marginTop: 10,
                                    borderBottomWidth: 1,
                                    borderColor: "#E0E0E0"
                                }}>
                                    <Image
                                        style={{ height: 100, width: 100, resizeMode: "contain", borderRadius: 10 }}
                                        source={{ uri: item?.imageUrl }}
                                    />
                                    <View
                                        style={{
                                            flexDirection: "column",
                                            left: 20,
                                        }}
                                    >
                                        <Text style={{ fontSize: 16 }}>{item.name}</Text>
                                        <Text style={{ fontSize: 14 }}>Rp.{item.price}</Text>
                                        <Text style={{ color: "gray" }}>Jumlah : {item.quantity}</Text>
                                        <View style={{ flexDirection: "row", alignItems: "center", padding: 10 }}>
                                            <Text style={{ fontSize: 14 }}>Total : </Text>
                                            <Text style={{ fontSize: 16, fontWeight: "bold" }}>Rp.{item?.price * item?.quantity}</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>
                    <View style={{ flexDirection: 'row', padding: 10, backgroundColor: '#99FFCC', }}>
                        <Text>
                            Metode Pembayaran :
                        </Text>
                        <Text style={{ fontWeight: "bold", fontSize: 16 }}>{paymentMethod}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', marginBottom: 30 }}>
                        <Text>
                            Total Harga :
                        </Text>
                        <Text style={{ fontWeight: "bold" }}>{totalPrice}</Text>
                    </View>
                </View>
            </ScrollView>
            {confirmationSeller ? (
                <View>
                    <Pressable
                        onPress={CanceledOrder}
                        style={{
                            backgroundColor: "#E0E0E0",
                            height: 50,
                            width: "100%",
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "row",
                            position: "absolute",
                            bottom: 4
                        }}
                    >
                        <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }}>Batalkan Pesanan</Text>
                    </Pressable>
                </View>
            ) : (
                <View>
                    <Pressable
                        onPress={confirmationOrder}
                        style={{
                            backgroundColor: "#000033",
                            height: 50,
                            width: "100%",
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "row",
                            position: "absolute",
                            bottom: 4
                        }}
                    >
                        <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }}>Konfirmasi Pesanan</Text>
                    </Pressable>
                </View>
            )}

        </View>

    )
}

export default InfoOrder

const styles = StyleSheet.create({})