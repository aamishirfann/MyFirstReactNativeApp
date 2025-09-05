import { useFocusEffect } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const DetailScreen = ({navigation}) => { 

  

  useFocusEffect(
    React.useCallback(() => {
     setTimeout(()=>{
    navigation.navigate('LoginForm')
},2000)
    }, [])
  );
    return(
        <View style={{flex:1,backgroundColor:'#3B82F6',alignItems:'center',justifyContent:'center'}}>
            <Image source={require("../../assets/logo.png")}/>
            <Text style={styles.title} >AutoReel</Text> 
            <Text style={styles.subTitle}>Premium Cars, Premium Experienc</Text>
        </View>
    );
}   


export default DetailScreen;

const styles = StyleSheet.create ({
    title:{
        fontSize: 26,
        fontWeight: "bold",
        textAlign: "center",
        color: '#FFFFFF',   
        marginBottom: 20,
    },
    subTitle:{
        color:'#FFFFFF',
        fontWeight:'400',
    }
})