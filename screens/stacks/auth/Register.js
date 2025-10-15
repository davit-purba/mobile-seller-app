import {
    StyleSheet,
    Text,
    View,
    SafeAreaView,
    Pressable,
    Image,
    KeyboardAvoidingView,
    TextInput,
    ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { MaterialIcons, AntDesign, FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import CheckBox from "expo-checkbox";
import { Alert } from "../../../components/ui/Alert";
import { Button } from "../../../components/ui/Button";
const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false)
    const [name, setName] = useState("");
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isModalVisible1, setIsModalVisible1] = useState(false);
    const [isModalVisible2, setIsModalVisible2] = useState(false);
    const [isModalVisible3, setIsModalVisible3] = useState(false);
    const [isModalVisible4, setIsModalVisible4] = useState(false);
    const [isModalVisible5, setIsModalVisible5] = useState(false);



    const handleRegister = async () => {

        try {
            if (!email || !password) {
                setIsModalVisible(true);
                return;
            };
            const response = await axios.get(`http://192.168.43.185:8002/check-email/${email}`);
            const data = response.data;

            if (data && data.exists) {
                setIsModalVisible3(true);
                return;
            }
            if (password !== confirmPassword) {
                setIsModalVisible1(true);
                return;
            }

            setLoading(true);
            const user = {
                name: name,
                email: email,
                password: password,
            };

            axios
                .post("http://192.168.43.185:8002/register", user)
                .then((response) => {
                    setIsModalVisible2(true);
                    console.log(response);

                    setName("");
                    setEmail("");
                    setPassword("");
                })
                .catch((error) => {
                    console.log("registration failed", error);
                    setIsModalVisible(true)
                })
                .finally(() => {
                    setLoading(false);
                });
        } catch (error) {
            console.error("Error occurred during registration:", error);
        }
    };
    const toggleModal = () => {
        setIsModalVisible(!isModalVisible);
    }
    const toggleModal1 = () => {
        setIsModalVisible1(!isModalVisible1);
    }
    const toggleModal2 = () => {
        setIsModalVisible2(!isModalVisible2);
    }
    const toggleModal3 = () => {
        setIsModalVisible3(!isModalVisible3);
    }
    const toggleModal4 = () => {
        setIsModalVisible4(!isModalVisible4);
    }
    const toggleModal5 = () => {
        setIsModalVisible5(!isModalVisible5);
    }
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }
    return (
        <SafeAreaView
            style={{ flex: 1, backgroundColor: "#000033", alignItems: "stretch" }}>
            <View style={{ alignItems: "center" }}>
                <Image
                    style={{ width: 250, height: 220 }}
                    source={require("../../../assets/image/logo.png")}
                    resizeMode="contain"
                />
            </View>

            <Alert isVisible={isModalVisible3}>
                <Alert.Container>
                    <Alert.Header title="KedanApp" />
                    <Alert.Body>
                        <Text style={{
                            fontSize: 16,
                            fontWeight: "400",
                            textAlign: "center",
                        }}>Email telah digunakan!</Text>
                    </Alert.Body>
                    <Alert.Footer>
                        <Button title="Ok" onPress={toggleModal3} />
                    </Alert.Footer>
                </Alert.Container>
            </Alert>

            <Alert isVisible={isModalVisible2}>
                <Alert.Container>
                    <Alert.Header title="KedanApp" />
                    <Alert.Body>
                        <Text style={{
                            fontSize: 16,
                            fontWeight: "400",
                            textAlign: "center",
                        }}>Berhasil melakukan pendaftaran</Text>
                    </Alert.Body>
                    <Alert.Footer>
                        <Button title="Ok" onPress={toggleModal2} />
                    </Alert.Footer>
                </Alert.Container>
            </Alert>


            <Alert isVisible={isModalVisible1}>
                <Alert.Container>
                    <Alert.Header title="KedanApp" />
                    <Alert.Body>
                        <Text style={{
                            fontSize: 16,
                            fontWeight: "400",
                            textAlign: "center",
                        }}>Kata Sandi dan Konfirmasi Kata Sandi tidak cocok!</Text>
                    </Alert.Body>
                    <Alert.Footer>
                        <Button title="Ok" onPress={toggleModal1} />
                    </Alert.Footer>
                </Alert.Container>
            </Alert>

            <Alert isVisible={isModalVisible}>
                <Alert.Container>
                    <Alert.Header title="KedanApp" />
                    <Alert.Body>
                        <Text style={{
                            fontSize: 16,
                            fontWeight: "400",
                            textAlign: "center",
                        }}>Email dan Password tidak boleh kosong!</Text>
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
                            Buat akun
                        </Text>
                    </View>
                    <View style={{ alignItems: "center" }}>
                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 5,
                                backgroundColor: "white",
                                paddingVertical: 5,
                                borderRadius: 5,
                            }}
                        >

                            <TextInput
                                value={name}
                                onChangeText={(text) => setName(text)}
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
                                placeholder="Nama pengguna"
                            />
                        </View>
                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 5,
                                backgroundColor: "white",
                                paddingVertical: 5,
                                borderRadius: 5,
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
                    <View style={{ alignItems: "center" }}>
                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 5,
                                backgroundColor: "white",
                                paddingVertical: 5,
                                borderRadius: 5,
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
                                    marginTop: 10,
                                    borderWidth: 2,
                                    borderColor: "rgb(224,224,224)",
                                    padding: 8,
                                    alignItems: "center"
                                }}
                                placeholder="Masukkan kata sandi"
                            />
                        </View>
                    </View>
                    <View style={{ alignItems: "center" }}>
                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 5,
                                backgroundColor: "white",
                                paddingVertical: 5,
                                borderRadius: 5,
                            }}
                        >

                            <TextInput
                                value={confirmPassword}
                                onChangeText={(text) => setConfirmPassword(text)}
                                secureTextEntry={!showPassword}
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
                                placeholder="Masukkan ulang kata sandi"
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
                    <View style={{ marginTop: 10 }} />
                    <Pressable
                        onPress={handleRegister}
                        style={{
                            width: 200,
                            backgroundColor: "#000033",
                            borderRadius: 14,
                            marginLeft: "auto",
                            marginRight: "auto",
                            padding: 10,
                            elevation: 8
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
                            Daftar
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={() => navigation.goBack()}
                        style={{ marginTop: 15 }}
                    >
                        <Text style={{ textAlign: "center", color: "gray" }}>
                            Sudah memiliki akun? Masuk
                        </Text>
                    </Pressable>
                </KeyboardAvoidingView>
            </View>
        </SafeAreaView>
    );
};

export default Register;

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
        marginLeft: 145,
        margin: 50
    },
});