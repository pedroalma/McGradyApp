import React from "react";
import { StyleSheet, View,Text } from "react-native";
export default props =>{
    return(
        <View style={style.container}>
            <Text style={style.txtTam}>Details Screen</Text>
        </View>
    )
}
const style = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    txtTam:{
        fontSize:30,
    }
})