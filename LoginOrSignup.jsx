import React from "react";
import { Text, View, Image, TouchableOpacity, StyleSheet } from "react-native";

const LoginOrSignup = () => {
  return (
    <View style={styles.container}>

      <Image source={require("../../assets/logo.png")} style={styles.imageLogo} />

      <Text style={styles.title}>AutoReel</Text>

      <View style={styles.textContainer}>
        <Text style={styles.textOne}>Login or Sign up</Text>
        <Text style={styles.textOneTwo}>
          With a reelestate.com account, find your perfect property with
          features designed for buyers just like you.
        </Text>
      </View>

      <TouchableOpacity style={styles.buttonPrimary}>
        <Text style={{color:'#FFF',fontWeight:'bold', fontSize:16,}}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary}>
        <Text style={styles.buttonText}>Sign up</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginOrSignup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  imageLogo: {
    width: 120,
    height: 120,
    marginTop: 100,
    marginBottom: 10,
  },
  title: {
    fontWeight: "bold",
    fontSize: 26,
    color: "#3B82F6",
    textAlign: "center",
    marginBottom: 20,
  },
  textContainer: {
    alignSelf: "stretch", // takes full width
    marginBottom: 20,
  },
  textOne: {
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 6,
    color: "#000",
  },
  textOneTwo: {
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
  },
  buttonPrimary: {
    backgroundColor: "#3B82F6",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 200,
    width: "100%",
    alignItems: "center",
  },
  buttonSecondary: {
    backgroundColor: "white",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 10,
    width: "100%",
    alignItems: "center",
    borderWidth:1,

  },
  buttonText: {
    color: "black",
    fontSize: 16,
    fontWeight: '700',
  },
});
