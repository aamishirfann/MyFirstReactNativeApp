import{View, Text, TextInput, TouchableOpacity, StyleSheet, Image} from "react-native";
import React, { use, useState } from "react";
import { useNavigation } from "@react-navigation/native";
const LoginForm =() => {

    const navigation = useNavigation();

    const [email , setEmail] = useState ('');
    const [password, setPassword]= useState('');
    const[rememberMe, setRememberMe]= useState(false);

    const handleLogin = () => {
        console.log('email', email);
        console.log('password', password);
        console.log('rememberMe', rememberMe);

        setEmail(' ');
        setPassword('');

    }

    return(
        <View style = {styles.container}>
            <Image source={require("../../assets/logo.png")} style = {styles.image}/>
            <Text style = {styles.title}>AutoReel</Text>
            <Text style={styles.heading}>Login</Text>
            <Text>Please enter your details.</Text>
            <Text style = {{fontWeight : 'bold', marginTop: 10}}>Email / Phone</Text>

            <TextInput 
            style={styles.input}
            placeHolder = 'Email'
            value = {email}
            onChangeText = {setEmail}
            keyboardType= "email-address"
            autoCaptalize = 'none'
            placeHolderTextColor = 'black'

            />
            <Text style = {{fontWeight: 'bold'}}>Password</Text>
            <TextInput
            style={styles.input}
            placeHolder = 'Password'
            value = {password}
            onChangeText={setPassword}
            placeholderTextColor={'#000000'}
            secureTextEntry
            />
            <TouchableOpacity onPress={()=> console.log('Forgot Password pressed')}>
                <Text style={styles.forgotPassword}>Forgot password?</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.rememberContainer} onPress={() => setRememberMe (!rememberMe)}>
                <View style = {[styles.checkBox, rememberMe && styles.checkedBox]}>
                {rememberMe && <Text style = {styles.checkMark}>✓</Text>}
                </View>
                <Text style={styles.rememberText}>Remember me for 30 days</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                 <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.googleButton}>
            <Image
            source={require("../../assets/google.png")}
            style={styles.googleIcon}
            />
            <Text style={styles.googleButtonText}>Sign in with Google</Text>
            </TouchableOpacity>
            <View style={styles.signUpContainer}>
                <Text style={styles.signupText}>Don't have an account?</Text>
                <TouchableOpacity onPress={() =>{navigation.navigate('SignUp')}}>
                    <Text style={styles.signupLink}>Sign up</Text>
                </TouchableOpacity>
            </View>
            
            
        </View>
    );
};

export default LoginForm;

const styles = StyleSheet.create ({
    container : {
        justifyContent: 'center',
        paddingTop: 40,
        paddingHorizontal:20,
        backgroundColor: 'white',
        marginTop:20,
        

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
    checkBox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderColor: "#000",
        borderRadius: 4,
        marginRight: 8,
        justifyContent: "center",
        alignItems: "center",
    },
    rememberContainer:{
         flexDirection: "row",
        alignItems: "center",
        marginBottom: 15,
    },
    checkMark:{
         color: "white",
        fontSize: 14,
        fontWeight: "bold",
    },
    checkedBox:{
            backgroundColor: "#3B82F6",

    },
    rememberText:{
          fontSize: 14,
          color: "black",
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
     forgotPassword :{
    color: '#3B82F6',   
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'right', 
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
    signUpContainer:{
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 15,
    },
    signupText:{
        fontSize: 14,
        color: "black", 
        marginRight: 5,
    },
    signupLink:{ 
        fontSize: 14,
        color: "#3B82F6",
        fontWeight: "bold",
    },


});