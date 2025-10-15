import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  KeyboardAvoidingView,
  TextInput,
  Pressable,
  ActivityIndicator
} from "react-native";
import { Alert } from "../../../components/ui/Alert";
import { Button } from "../../../components/ui/Button";
import React, { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CheckBox from "expo-checkbox";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);


  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const token = await AsyncStorage.getItem("authToken");

        if (token) {
          navigation.replace("Main");
        }
      } catch (err) {
        console.log("error message", err);
      }
    };
    checkLoginStatus();
  }, []);

  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);
  };

  const handleLogin = () => {
    setLoading(true);
    const user = {
      email: email,
      password: password,
    };

    axios
      .post("http://192.168.43.185:8002/login", user)
      .then((response) => {
        console.log(response);
        const token = response.data.token;
        AsyncStorage.setItem("authToken", token);
        navigation.replace("Main");
        console.log("tokenn", token)

      })
      .catch((error) => {
        console.log(error);
        setIsModalVisible(true);

      })
      .finally(() => {
        setLoading(false);
      });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#000033", alignItems: "stretch" }}
    >
      <View style={{ alignItems: "center" }}>
        <Image
          style={{ width: 250, height: 220 }}
          source={require("../../../assets/image/logo.png")}
          resizeMode="contain"
        />
      </View>

      <Alert isVisible={isModalVisible}>
        <Alert.Container>
          <Alert.Header title="KedanApp" />
          <Alert.Body>
            <Text style={{
              fontSize: 16,
              fontWeight: "400",
              textAlign: "center",
            }}>Email dan Password yang anda masukkan tidak benar!</Text>
          </Alert.Body>
          <Alert.Footer>
            <Button title="Ok" onPress={toggleModal} />
          </Alert.Footer>
        </Alert.Container>
      </Alert>
      <View style={{ backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20, bottom: 0, flex: 1 }}>
        <KeyboardAvoidingView>
          <View style={{ alignItems: "center" }}>
            <Text
              style={{
                fontSize: 17,
                fontWeight: "bold",
                marginTop: 10,
                color: "#041E42",
              }}
            >
              Selamat datang
            </Text>
            <View style={{}}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 5,
                  backgroundColor: "white",
                  paddingVertical: 5,
                }}
              >

                <TextInput
                  value={email}
                  onChangeText={(text) => setEmail(text)}
                  style={{
                    color: "black",
                    width: 300,
                    borderRadius: 10,
                    marginTop: 10,
                    borderWidth: 2,
                    borderColor: "rgb(224,224,224)",
                    padding: 8,
                    alignItems: "center"
                  }}
                  placeholder="Masukkan email"
                />
              </View>
            </View>
            <View style={styles.loading} >
              {loading && <ActivityIndicator style={styles} size={60} color="#000033" />}
            </View>
            <View style={{}}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 5,
                  backgroundColor: "white",
                  paddingVertical: 5,
                  borderRadius: 5,
                  marginTop: 20,
                }}
              >
                <TextInput
                  value={password}
                  onChangeText={(text) => setPassword(text)}
                  secureTextEntry={!showPassword}
                  style={{
                    color: "black",
                    width: 300,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: "rgb(224,224,224)",
                    padding: 8,
                    alignItems: "center"
                  }}
                  placeholder="Masukkan kata sandi"
                />

              </View>
            </View>
            <View style={styles.container}>
              <View style={styles.wrapper}>
                <CheckBox
                  value={showPassword}
                  onValueChange={togglePasswordVisibility}
                  color={showPassword ? "#000033" : undefined}
                />
                <Text style={styles.text}>
                  tampilkan kata sandi
                </Text>
              </View>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            <Text style={{ color: "#007FFF", fontWeight: "500" }}>
              Lupa kata sandi
            </Text>
          </View>

          <View style={{ marginTop: 20 }} />

          <Pressable
            onPress={handleLogin}
            style={{
              width: 200,
              backgroundColor: "#000033",
              borderRadius: 14,
              marginLeft: "auto",
              marginRight: "auto",
              padding: 10,
              elevation: 4
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: "white",
                fontSize: 16,
                fontWeight: "bold",
              }}
            >
              Sign in
            </Text>
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate("Register")}
            style={{ marginTop: 15 }}
          >
            <Text style={{ textAlign: "center", color: "gray" }}>
              Tidak punya akun? Daftar
            </Text>
          </Pressable>
          <View>
            <Text style={{ textAlign: "center", color: "gray", margin: 10 }}>
              atau
            </Text>
            <Text style={{ textAlign: "center", color: "gray" }}>
              Masuk dengan sosial
            </Text>
            <View style={{ alignItems: "center", marginTop: 10, flexDirection: "row", justifyContent: "space-around" }}>
              <Pressable
                style={{ backgroundColor: "white", borderRadius: 10, elevation: 2, padding: 10 }}
              >
                <Image
                  source={require("../../../assets/image/google.png")}
                  style={{ width: 30, height: 30 }}
                  resizeMode="contain"
                />
              </Pressable>
              <Pressable
                style={{ backgroundColor: "white", borderRadius: 10, elevation: 3, padding: 10, }}
              >
                <Image
                  source={require("../../../assets/image/twitter.png")}
                  style={{ width: 30, height: 30 }}
                  resizeMode="contain"
                />
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 10,
  },
  wrapper: {
    display: "flex",
    flexDirection: "row",
    alignContent: "center",
  },
  text: {
    marginLeft: 10,
  },
  loading: {
    position: "absolute",
    margin: 55,
  },
});