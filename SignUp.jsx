import { Text,View,TextInput,Image, StyleSheet, TouchableOpacity } from  "react-native";
import React from "react";
import { useState } from "react";

const SignUp = ({navigation}) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignIn =()=>{
        console.log('name', name);
        console.log('email', password);
        console.log('password',password);

        setName(' ');
        setEmail (' ');
        setPassword(' ');
    }

    return(
        <View style={styles.container}>
            <Image source={require('../../assets/logo.png')} style={styles.image}/>
            <Text style={styles.title}>AutoReel</Text>
            <Text style={styles.heading}>SignUp</Text> 
            <Text>Please enter your details.</Text>

            <Text style={{fontWeight:'500', marginTop: 10}}>Name*</Text>
            <TextInput
            style={styles.input}
            placeholder=" Enter your name"
            value={name}
            onChangeText={setName}
            autocaplitalize="words"
            keyboardType="default"
            placeholderTextColor={'#000000'}
            />
            <Text style={{fontWeight:'500'}}>Email*</Text>
            <TextInput
            style={styles.input}
            placeholder="Enter your email"
            value={email} 
            onChangeText={setEmail}
            autocaplitalize="none"
            keyboardType="email-address"
            placeholderTextColor={'#000000'}
            />
            <Text style={{fontWeight:'500'}}>Password*</Text>
            <TextInput
            style={styles.input}
            placeholder="Create a password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor={'#000000'}
            />
            <Text>Must be at least 8 characters.</Text>

            <TouchableOpacity  style={styles.button}onPress={handleSignIn}>
                <Text style={styles.buttonText}>Sign up</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.googleButton} >
                <Image source={require('../../assets/google.png')} style={styles.googleIcon}/>
                <Text style={styles.googleButtonText}>Signin with Google</Text>
            </TouchableOpacity>

            <View style={styles.loginContainer}>
                <Text  style={styles.loginText}>Already have an account?</Text>
                <TouchableOpacity>
                    <Text style={styles.loginLink}>Login</Text>
                </TouchableOpacity>
            </View>

           
        </View>
    );
};

export default SignUp;

const styles = StyleSheet.create ({
     container : {
        flex:1,
        backgroundColor:'#fff',
        justifyContent: 'center',
        paddingTop:10,
        paddingHorizontal:20,
    },
    heading: {
        fontSize: 20,
        fontWeight:'bold',
        color:'black'

    },
    input:{
        height: 50,
        borderColor:'black',
        borderWidth:1,
        borderRadius:10,
        marginTop:10,
        marginBottom:10,
        backgroundColor:'#fff',
        fontSize:15,
        color:'black',
    },
     image : {
        width: 120,          
        height: 120,
        resizeMode: "contain",
        alignSelf: "center", 
     },
     title:{
        fontSize: 26,
        fontWeight: "bold",
        textAlign: "center",
        color: "#3B82F6",   
        marginBottom: 20,
     },
    button : {
        backgroundColor:'#3B82F6',
        padding: 10,
        alignItems:'center',
        borderRadius:10,
        paddingVertical:15,
    },
    buttonText : {
        color:'white',
        fontSize:18,
        fontWeight:'bold'
     },
       googleButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
        borderWidth: 0.5,
        borderColor: "#ddd",
        borderRadius: 10,
        paddingVertical: 12,
        marginTop: 15,
    },
    googleIcon:{
        width: 20,
        height: 20,
        marginRight: 10,
    },
    googleButtonText:{
         fontSize: 16,
        color: "#000",
        fontWeight: "500",
    },
     loginContainer:{
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 15,
    },
    loginText:{
        fontSize: 14,
        color: "black", 
        marginRight: 5,
    },
    loginLink:{ 
        fontSize: 14,
        color: "#3B82F6",
        fontWeight: "bold",
    },

})