import React, { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, Image, StyleSheet} from "react-native";

const CreateProfile=()=>{
    const [name, setName]          = useState(" ");
    const [phone , setPhone]       = useState(" ");
    const [whatsapp, setWhatsapp]  = useState(" " );
    const [gender , setGender]     = useState(" ");
    const [location, setLocation]  = useState (" ");
    return(
        <View style={styles.container}>
            <Text style={styles.heading}> Create Profile</Text>

            <TouchableOpacity style={styles.imageContainer}>
                <Image source={require('../../assets/camera.png')}  style={styles.imageIcon}/>
            </TouchableOpacity>

            <Text style={styles.addPhotoText}>Add Profile Photo</Text>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
            style={styles.input}
            placeholder="Enter your full name "
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            keyboardType="default"
            />
            <Text style={styles.label}>Phone #</Text>
            <TextInput
            style={styles.input}
            placeholder="+92"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            />

            <Text style={styles.label}>Full Name</Text>
            <TextInput
            style={styles.input}
            placeholder="+92"
            value={whatsapp}
            onChangeText={setWhatsapp}
            keyboardType="phone-pad"
            />

            <Text style={styles.label}>Gender</Text>
            <View style={styles.genderContainer}>
            <TouchableOpacity
            style={styles.radioContainer}
            onPress={() => setGender("male")}
            >
            <View style={[styles.radioCircle, gender === "male" && styles.selected]} />
            <Text style={styles.radioText}>Male</Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={styles.radioContainer}
            onPress={() => setGender("female")}
            >
            <View
            style={[styles.radioCircle, gender === "female" && styles.selected]}
            />
            <Text style={styles.radioText}>Female</Text>
            </TouchableOpacity>
            </View>

            <Text style={styles.label}>Location</Text>
            <TextInput
            style={styles.input}
            placeholder="Enter your city"
            value={location}
            onChangeText={setLocation}
            />

            <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>
            </View>
    );
};

export default CreateProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 8,
  },
  imageIcon: {
    width: 40,
    height: 40,
    tintColor: "#999",
  },
  addPhotoText: {
    textAlign: "center",
    color: "#555",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight:'500',
    color: "#333",
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    fontSize: 14,
  },
  genderContainer: {
    flexDirection: "row",
    marginBottom: 10,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#666",
    marginRight: 6,
  },
  selected: {
    backgroundColor: "#3B82F6",
  },
  radioText: {
    fontSize: 14,
    color: "#333",
  },
  button: {
    backgroundColor: "#3B82F6",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});