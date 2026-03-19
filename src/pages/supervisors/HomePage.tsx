import {pageStyles} from "@/src/constants/home-page.style";
import {StatusBar} from "react-native";
import {ScrollView, View} from "tamagui";
import React from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import CenterTile from "@/src/components/CenterTile";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {SupervisorMainStackParamList} from "@/src/navigation/SupervisorMainStack";
import Navbar from "@/src/components/Navbar";

function HomePage() {
    const navigation = useNavigation<NativeStackNavigationProp<SupervisorMainStackParamList>>();

    const handleTilePress = () => {
        navigation.navigate("Scan");
    };

    return (
        <SafeAreaView style={pageStyles.safe}>
            <StatusBar barStyle="dark-content" />

            <ScrollView style={pageStyles.scroll} contentContainerStyle={pageStyles.scrollContent}
                        showsVerticalScrollIndicator={false}>


                <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 100 }}>
                    <CenterTile label="Sign Off a Task" sublabel="Scan a QR code to mark the student's task as completed." ionIconName="barcode-outline" onPress={handleTilePress}/>
                </View>

            </ScrollView>
            <Navbar currentRoute={"Home"} />
        </SafeAreaView>

    )

}

export default HomePage;