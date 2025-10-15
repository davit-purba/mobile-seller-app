import { StyleSheet, Text, View, ScrollView, TextInput, Pressable, Alert, Image } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import React, { useState, useEffect, useContext } from 'react';
import { UserType } from '../../../context/UserContext';
import axios from 'axios';
import * as ImagePicker from 'expo-image-picker';
import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { jwtDecode } from 'jwt-decode';
import AsyncStorage from '@react-native-async-storage/async-storage';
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

const CreateProduct = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [countInStock, setCountInStock] = useState(0);
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState(null);
  const { userId, setUserId } = useContext(UserType);
  const [imageUrl, setImageUrl] = useState(null);
  const navigation = useNavigation();
  const [dataCategories, setDataCategories] = useState([]);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
    try {
      const response = await axios.get("http://192.168.43.185:8002/categories");
      const { categories } = response.data;
      setDataCategories(categories);
    } catch (error) {
      console.log("error", error);
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [16, 15],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUrl(result.assets[0].uri);
    }
  };

  const uploadImage = () => {
    if (imageUrl === null) {
      pickImage();
    }
    else {
      return;
    }
  }


  const handleAddProduct = async () => {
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

    const product = {
      name,
      description,
      price,
      countInStock,
      seller: userId,
      category,
      location,
      imageUrl: downloadURL,
    };

    axios.post("http://192.168.43.185:8002/products", { userId, product })
      .then((response) => {
        Alert.alert("Success", "Product added successfully");
        setName("");
        setDescription("");
        setPrice(0);
        setCountInStock(0);
        setCategory(null);
        setImageUrl(null);

        setTimeout(() => {
          navigation.goBack();
        }, 500);
      })
      .catch((error) => {
        Alert.alert("Error", "Failed to add product");
        console.log("error", error);
      });
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 30 }}>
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
            onChangeText={(Number) => setPrice(Number)}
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
            onChangeText={(Number) => setCountInStock(Number)}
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
          onPress={handleAddProduct}
          style={{
            backgroundColor: "#000033",
            height: 55,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 20,
          }}
        >
          <Text style={{ fontWeight: "bold", color: "white"}}>Upload</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

export default CreateProduct;

const styles = StyleSheet.create({});





