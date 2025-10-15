import { StyleSheet, Text, View, ScrollView, TextInput, Pressable, Alert, Image } from 'react-native'
import { Picker } from '@react-native-picker/picker';
import React, { useState, useEffect, useContext } from 'react'
import { UserType } from '../../../context/UserContext';
import axios from 'axios';
import * as ImagePicker from 'expo-image-picker';
import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import firebase from 'firebase/compat/app'
import 'firebase/compat/storage'

const firebaseConfig = {
  apiKey: "AIzaSyCmj2Ne5x7_TDF2og8LTGm3LdlKSVMB5gc",
  authDomain: "kedanapp-d079d.firebaseapp.com",
  projectId: "kedanapp-d079d",
  storageBucket: "kedanapp-d079d.appspot.com",
  messagingSenderId: "65243113045",
  appId: "1:65243113045:web:dcc559e0dec081bf5716dc",
  measurementId: "G-0LSQ916ZEV"
};

firebase.initializeApp(firebaseConfig);

const UpdateProduct = ({ route }) => {
  const { productId, nameUpdated, descriptionUpdated, priceUpdated, countInStockUpdated, locationUpdated, categoryUpdated, imageUrlUpdated } = route.params;
  const [name, setName] = useState(nameUpdated);
  const [description, setDescription] = useState(descriptionUpdated);
  const [price, setPrice] = useState(priceUpdated);
  const [countInStock, setCountInStock] = useState(countInStockUpdated);
  const [seller, setSeller] = useState();
  const [location, setLocation] = useState(locationUpdated);
  const [category, setCategory] = useState(categoryUpdated);
  const { userId, setUserId } = useContext(UserType);
  const [imageUrl, setImageUrl] = useState(imageUrlUpdated);
  const [dataCategories, setDataCategories] = useState();
  const navigation = useNavigation();



  const fetchCategory = async () => {
    try {
      const response = await axios.get("http://192.168.43.185:8002/categories");

      const { categories } = response.data;

      setDataCategories(categories);

    } catch (error) {
      console.log("error", error)
    }
  }
  console.log("ImagesUrl", imageUrl)
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [16, 15],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setImageUrl(result.assets[0].uri);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      const token = await AsyncStorage.getItem("authToken");
      const decodedToken = jwtDecode(token);
      const userId = decodedToken.userId;
      setUserId(userId)
    }

    fetchUser();
    fetchCategory();
  }, []);

  const handleUpdatedProduct = async () => {

    let downloadURL = null;
    if (imageUrl) {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const imageName = `product-images/${userId}-${Date.now()}`;
      const storageRef = firebase.storage().ref().child(imageName);
      await storageRef.put(blob);
      downloadURL = await storageRef.getDownloadURL();
      console.log("downloadUrl", downloadURL)
    }

    const productUpdate = {
      name,
      description,
      price,
      countInStock,
      seller: userId,
      category,
      imageUrl: downloadURL
    }
    axios.put(`http://192.168.43.185:8002/products/${userId}/${productId}`, productUpdate).then((response) => {
      Alert.alert("Success", "Product Updated successfully");

      setTimeout(() => {
        navigation.goBack();
      }, 500)

    }).catch((error) => {
      Alert.alert("Error", "Failed to Updated product")
      console.log("error", error)
    })
  }

  const uploadImage = () => {
    if (imageUrl === null) {
      pickImage();
    }
    else {
      return;
    }
  }

  return (
    <ScrollView style={{ marginTop: 30 }}>
      <View style={{}} />

      <View style={{ padding: 10 }}>
        <Text style={{ fontSize: 17, fontWeight: "bold" }}>
          <Pressable
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back-sharp" size={28} color="rgba(0, 0, 0, 0.5)" />
          </Pressable>
        </Text>
        <View style={{ marginVertical: 10 }}>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>
            Nama produk
          </Text>

          <TextInput
            value={name}
            onChangeText={(text) => setName(text)}
            placeholderTextColor={"black"}
            style={{
              padding: 10,
              borderColor: "#D0D0D0",
              borderWidth: 1,
              marginTop: 10,
              borderRadius: 5,
            }}
            placeholder=""
          />
        </View>

        <View style={{ marginVertical: 10 }}>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>
            Deskripsi produk
          </Text>

          <TextInput
            value={description}
            onChangeText={(text) => setDescription(text)}
            placeholderTextColor={"black"}
            style={{
              padding: 10,
              borderColor: "#D0D0D0",
              borderWidth: 1,
              marginTop: 10,
              borderRadius: 5,
            }}
            placeholder=""
          />
        </View>

        <View style={{ marginVertical: 10 }}>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>
            Harga
          </Text>
          <TextInput
            value={price}
            onChangeText={(value) => setPrice(value)}
            placeholderTextColor={"black"}
            style={{
              padding: 10,
              borderColor: "#D0D0D0",
              borderWidth: 1,
              marginTop: 10,
              borderRadius: 5,
            }}
            placeholder=""
          />
        </View>

        <View style={{ marginVertical: 10 }}>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>
            Stok
          </Text>
          <TextInput
            value={countInStock}
            onChangeText={(value) => setCountInStock(value)}
            placeholderTextColor={"black"}
            style={{
              padding: 10,
              borderColor: "#D0D0D0",
              borderWidth: 1,
              marginTop: 10,
              borderRadius: 5,
            }}
            placeholder=""
          />
        </View>

        <View style={{ marginVertical: 10 }}>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>
            Lokasi
          </Text>

          <TextInput
            value={location}
            onChangeText={(text) => setLocation(text)}
            placeholderTextColor={"black"}
            style={{
              padding: 10,
              borderColor: "#D0D0D0",
              borderWidth: 1,
              marginTop: 10,
              borderRadius: 5,
            }}
            placeholder=""
          />
        </View>

        <View style={{ marginVertical: 10 }}>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>Kategori</Text>
          <Picker
            selectedValue={category}
            style={{
              height: 50,
              width: '100%',
            }}
            onValueChange={(itemValue) => setCategory(itemValue)}
          >
            <Picker.Item label="Pilih Kategori" value={null} />
            {dataCategories && dataCategories.map((item) => (
              <Picker.Item key={item?._id} label={item?.name} value={item?._id} />
            ))}
          </Picker>
        </View>

        <View style={{ marginVertical: 10 }}>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>Pilih Gambar</Text>
          <Pressable onPress={uploadImage} style={{ marginTop: 10 }}>
            <View style={{ width: 200, height: 200, backgroundColor: 'lightgray', justifyContent: 'center', alignItems: 'center' }}>
              {imageUrl ? <Image source={{ uri: imageUrl }} style={{ width: 200, height: 200 }} /> : <Text>Upload Image</Text>}
            </View>
          </Pressable>
          <View style={{ flexDirection: "row", justifyContent: "center", gap: 8, marginTop: 4, right: 5 }}>
            <Pressable onPress={pickImage} style={{}}>
              <View style={{}}>
                {imageUrl ? <MaterialIcons name="change-circle" size={24} color="black" style={{ backgroundColor: "#00BFFF", padding: 3 }} /> : <Text></Text>}
              </View>
            </Pressable>
            <Pressable onPress={() => setImageUrl(null)} style={{}}>
              <View style={{}}>
                {imageUrl ? <AntDesign name="delete" size={20} color="black" style={{ backgroundColor: "red", padding: 5 }} /> : <Text></Text>}
              </View>
            </Pressable>
          </View>
        </View>

        <Pressable
          onPress={handleUpdatedProduct}
          style={{
            backgroundColor: "#000033",
            height: 55,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 20,
          }}
        >
          <Text style={{ fontWeight: "bold", color: "white" }}>Updated</Text>
        </Pressable>
      </View>
    </ScrollView>
  )
}

export default UpdateProduct

const styles = StyleSheet.create({})