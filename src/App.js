import React from "react";
import { StyleSheet,Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

import Props from './components/HomeScreen'
import HomeScreen from "./components/HomeScreen";
import DetailsScreen from "./components/DetailsScreen";

export default props =>{
    return(
        <SafeAreaView style={style.container}>
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Home">
                    <Stack.Screen options={{title:"minha Home"}} name="Home" component={HomeScreen}/>
                    <Stack.Screen name="Details" component={DetailsScreen}/>
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaView>
    )
}
const style = StyleSheet.create({
    container:{
        flex:1
    }
})