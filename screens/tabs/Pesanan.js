import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View, Image } from 'react-native'
import React, { useState, useContext, useEffect } from 'react'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { UserType } from '../../context/UserContext'
import axios from 'axios'

const Pesanan = () => {
  const [option, setOption] = useState(false);
  const [products, setProduct] = useState();
  const { userId, setUserId } = useContext(UserType);
  const [currentStep, setCurrentStep] = useState(0);
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState("");
  const [orders, setOrders] = useState([]);


  const steps = [
    { title: "Produk Saya", content: "List Produk" },
    { title: "Baru Ditambahkan", content: "Baru ditambahkan" },
    { title: "Produk Terjual", content: "Produk terjual" },
  ];


  console.log(userId)




  const options = {
    description: "Adding To Wallet",
    currency: "INR",
    name: "Amazon",
    key: "rzp_test_E3GWYimxN7YMk8",
    amount: 100,
    prefill: {
      email: "void@razorpay.com",
      contact: "9191919191",
      name: "RazorPay Software",
    },
    theme: { color: "#F37254" },
  };

  useEffect(() => {
    fetchProduct();
  }, []);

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

  useFocusEffect(
    React.useCallback(() => {
      fetchOrders();
    }, [])
  )
  useEffect(() => {
    fetchOrders();
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`http://192.168.43.185:8002/orders/${userId}`).then(response);

      const { orders } = response.data;
      setOrders(orders);
    } catch (error) {
      Alert.alert("Failed", "Failed get orders data")
    }
  }
  console.log("orders this ", orders)

  console.log("produk user", products)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{
        paddingTop: 20, backgroundColor: "white",
      }}>
        <View style={{ width: 40 }}>
          <Text>{ }</Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 5,
            position: "absolute",
            paddingTop: 11
          }}
        >
          <ScrollView horizontal style={{}}>
            <View style={{ flexDirection: "row", flex: 1, marginHorizontal: 20, gap: 15 }}>
              <View style={{}}>
                <Pressable
                  onPress={() => setCurrentStep(0)}>
                  {currentStep == 0 ? (
                    <View style={{}}>
                      <Text style={{ fontWeight: 500, color: "black", marginHorizontal: 8 }}>Pemesanan</Text>
                    </View>
                  ) : (
                    <View style={{}}>
                      <Text style={{ fontWeight: 500, color: "gray", marginHorizontal: 8 }}>Pemesanan</Text>
                    </View>
                  )}
                </Pressable>
                <View style={{ marginTop: 6 }}>
                  {currentStep == 0 && (
                    <View style={{ borderBottomColor: "000033", borderBottomWidth: 3, borderRadius: 2 }}>
                    </View>
                  )}
                </View>
              </View>

              <View style={{}}>
                <Pressable
                  onPress={() => setCurrentStep(2)}>
                  {currentStep == 2 ? (
                    <View style={{}}>
                      <Text style={{ fontWeight: 500, color: "black", marginHorizontal: 8 }}>Pengiriman</Text>
                    </View>
                  ) : (
                    <View style={{}}>
                      <Text style={{ fontWeight: 500, color: "gray", marginHorizontal: 8 }}>Pengiriman</Text>
                    </View>
                  )}
                </Pressable>
                <View style={{ marginTop: 6 }}>
                  {currentStep == 2 && (
                    <View style={{ borderBottomColor: "000033", borderBottomWidth: 3, borderRadius: 2 }}>
                    </View>
                  )}
                </View>
              </View>

              <View style={{}}>
                <Pressable
                  onPress={() => setCurrentStep(3)}>
                  {currentStep == 3 ? (
                    <View style={{}}>
                      <Text style={{ fontWeight: 500, color: "black", marginHorizontal: 8 }}>Dibatalkan</Text>
                    </View>
                  ) : (
                    <View style={{}}>
                      <Text style={{ fontWeight: 500, color: "gray", marginHorizontal: 8 }}>Dibatalkan</Text>
                    </View>
                  )}
                </Pressable>
                <View style={{ marginTop: 6 }}>
                  {currentStep == 3 && (
                    <View style={{ borderBottomColor: "000033", borderBottomWidth: 3, borderRadius: 2 }}>
                    </View>
                  )}
                </View>
              </View>

              <View style={{}}>
                <Pressable
                  onPress={() => setCurrentStep(4)}>
                  {currentStep == 4 ? (
                    <View style={{}}>
                      <Text style={{ fontWeight: 500, color: "black", marginHorizontal: 8 }}>Diterima</Text>
                    </View>
                  ) : (
                    <View style={{}}>
                      <Text style={{ fontWeight: 500, color: "gray", marginHorizontal: 8 }}>Diterima</Text>
                    </View>
                  )}
                </Pressable>
                <View style={{ marginTop: 6 }}>
                  {currentStep == 4 && (
                    <View style={{ borderBottomColor: "000033", borderBottomWidth: 3, borderRadius: 2 }}>
                    </View>
                  )}
                </View>
              </View>

            </View>
          </ScrollView>
        </View>

      </View>

      {/* Indexed */}

      {currentStep == 0 && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ backgroundColor: '#E0E0E0', borderRadius: 10, marginBottom: 40 }}>
            <View style={{ flex: 1, flexDirection: "column" }}
            >
              {orders.map((order) => (
                <View
                  key={order._id}
                  style={{ borderRadius: 20, marginVertical: 2, backgroundColor: "white", padding: 10 }} >
                  <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                    <Text style={{ fontSize: 14 }}>{order.createdAt.slice(0, 10)}</Text>
                  </View>
                  {order.canceledUser ? (
                    <Text style={{ color: "red" }}>Pesanan ini telah dibatalkan oleh pelanggan</Text>
                  ) : (
                    <Text></Text>
                  )}
                  {order.products.map((item) => (
                    <View
                    key={item?._id}>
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
                  <View style={{ flexDirection: "row", justifyContent: 'flex-end', marginTop: 10 }}>
                    <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                      SubTotal : Rp.{order?.totalPrice}
                    </Text>
                  </View>

                  <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 8, marginTop: 10, right: 5 }}>
                    {order.confirmationSeller ? (
                      <Pressable
                        style={{ width: 100, backgroundColor: "#CCFFE5", alignItems: "center", alignContent: "center", justifyContent: "center"}}>
                        <Text>Packing</Text>
                      </Pressable>
                    ) : (
                      <Pressable
                        style={{ alignItems: "center", alignContent: "center", justifyContent: "center"}}>
                        <Text>Draft</Text>
                      </Pressable>
                    )}
                    <Pressable
                      onPress={() => navigation.navigate("InfoOrder", {
                        orderId: order._id,
                        userId: order.user,
                        shippingAddress: order.shippingAddress,
                        totalPrice: order.totalPrice,
                        paymentMethod: order.paymentMethod,
                        confirmationSeller: order.confirmationSeller
                      })}
                      style={{ padding: 10, backgroundColor: "#E0E0E0", alignItems: "center", justifyContent: "space-between", flexDirection: "row" }}>
                      <Text>Lihat Pesanan</Text>
                    </Pressable>
                  </View>

                </View>
              ))}
            </View>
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
    </SafeAreaView>
  )
}

export default Pesanan

const styles = StyleSheet.create({})