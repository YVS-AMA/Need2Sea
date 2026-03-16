import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {SafeAreaView} from "react-native-safe-area-context";
import {pageStyles} from "@/src/constants/home-page.style";
import {StatusBar} from "react-native";
import {ScrollView, View} from "tamagui";
import CenterTile from "@/src/components/CenterTile";
import Navbar from "@/src/components/Navbar";
import React from "react";
import {HydrographyMainStackParamList} from "@/src/navigation/HydrographyMainStack";

function HomePage() {
    const navigation = useNavigation<NativeStackNavigationProp<HydrographyMainStackParamList>>();

    const handleTilePress = () => {
        navigation.navigate("Tasks");
    };

    return (
        <SafeAreaView style={pageStyles.safe}>
            <StatusBar barStyle="dark-content" />

            <ScrollView style={pageStyles.scroll} contentContainerStyle={pageStyles.scrollContent}
                        showsVerticalScrollIndicator={false}>

                <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 100 }}>
                    <CenterTile label="Tasks" sublabel="View all the available tasks." ionIconName="barcode-outline" onPress={handleTilePress}/>
                </View>

            </ScrollView>
            <Navbar currentRoute={"Home"} />
        </SafeAreaView>

    )

}

export default HomePage;