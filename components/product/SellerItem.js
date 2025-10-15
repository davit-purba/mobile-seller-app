import { StyleSheet, Text, View, Pressable, Image, Alert } from "react-native";
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { UserType } from "../../context/UserContext";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";


const SellerItem = ({ item }) => {
  const [addedToCart, setAddedToCart] = useState(false);
  const { userId, setUserId } = useContext(UserType)
  const navigation = useNavigation();
  const [dataCategories, setDataCategories] = useState()

  useEffect(() => {
    fetchCategory();
  }, [])


  const fetchCategory = async () => {
    try {
      const response = await axios.get("http://192.168.43.185:8002/categories");

      const { categories } = response.data;

      setDataCategories(categories);

    } catch (error) {
      console.log("error", error)
    }
  }

  
  console.log("userId", userId)


const deleteProduct = () => {

  const productId = item?._id;

  axios.delete(`http://192.168.43.185:8002/products/${userId}/${productId}`).then((response) => {
    Alert.alert("Success", "Product delete successfully");
  }).catch((error) => {
    Alert.alert("Error", "Failed to delete product")
    console.log("error", error)
  })
  console.log("produkkiDDDd", productId)
};

  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: "#D0D0D0",
        padding: 4,
        gap: 5,
        paddingBottom: 10,
        borderRadius: 6,
      }}

    >
      <View style={{ marginHorizontal: 10 }}>
        <View style={{ flexDirection: "row", borderBottomWidth: 0.3, borderColor: 'rgba(128,128,128,0.6)' }}>
          <Image
            style={{ width: 120, height: 114, resizeMode: "contain", marginBottom: 5 }}
            source={{ uri: item?.imageUrl }}
          />
          <View style={{ left: 20 }}>
            <Text style={{ fontSize: 15, fontWeight: "bold" }}>
              {item?.name}
            </Text>
            <Text style={{ fontSize: 15, fontWeight: "bold", marginTop: 5 }}>RP. {item?.price}
            </Text>
          </View>
        </View>

        <Text numberOfLines={1} style={{ width: "auto", marginTop: 10 }}>
          {item?.description}
        </Text>

        <Text numberOfLines={1} style={{ width: "auto", marginTop: 10 }}>Stock :
          {item?.countInStock}
        </Text>
        <Text numberOfLines={1} style={{ width: "auto", marginTop: 10 }}>
          {item?.location}
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginTop: 10,
          }}
        >
          <Pressable
            onPress={() => navigation.navigate("UpdateProduct", {
              productId: item?._id,
              nameUpdated: item?.name,
              descriptionUpdated: item?.description,
              priceUpdated: item?.price,
              countInStockUpdated: item?.countInStock,
              categoryUpdated: item.category,
              locationUpdated: item.location,
              imageUrlUpdated: item?.imageUrl
            })}
            style={{
              backgroundColor: "#00BFFF",
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 5,
              borderWidth: 0.9,
              borderColor: "#D0D0D0",
            }}
          >
            <Text style={{color: "white"}}>Edit</Text>
          </Pressable>

          <Pressable
          onPress={deleteProduct}
            style={{
              backgroundColor: "red",
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 5,
              borderWidth: 0.9,
              borderColor: "#D0D0D0",
            }}
          >
            <Text style={{color: "white"}}>Hapus</Text>
          </Pressable>
        </View>
      </View>
    </View>

  );
};

export default SellerItem;

const styles = StyleSheet.create({});
