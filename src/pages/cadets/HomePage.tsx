import React from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import {pageStyles, TILES} from "@/src/constants/home-page.style";
import {StatusBar, TouchableOpacity} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {ScrollView, View, Text } from "tamagui";
import ButtonsTile from "@/src/components/cadets/tasks/home-page/ButtonsTile";
import {colors} from "@/src/constants/style";
import {useNavigation} from "@react-navigation/core";
import Navbar from "@/src/components/cadets/Navbar";
import useSteeringData from "@/src/hooks/steering-data-hook";

function HomePageCadets() {
    const { steeringData } = useSteeringData();
    const navigation = useNavigation();
    const handleChatPress= () => {
        navigation.navigate('Chat' as never);
    }

    const handleTilePress= (key: string) => {
        console.log(`Tile pressed: ${key}`);
        if (key === 'steering') {
            navigation.navigate('SteeringCertificates', steeringData);
        }
    };


    const gridTiles = TILES.slice(0, 4);
    const wideTile = TILES[4];

    return (
        <SafeAreaView style={pageStyles.safe}>
            <StatusBar barStyle="dark-content" />

            <View style={pageStyles.header}>

                <TouchableOpacity style={pageStyles.chatBtn} onPress={handleChatPress} activeOpacity={0.80}>
                    <Ionicons name="chatbubble-ellipses" size={18} color={colors.secondary} />
                    <View style={pageStyles.unreadDot} />
                </TouchableOpacity>
            </View>

            <ScrollView style={pageStyles.scroll} contentContainerStyle={pageStyles.scrollContent}
                        showsVerticalScrollIndicator={false}>
                <Text style={pageStyles.sectionLabel}>Quick Access</Text>

                <View style={pageStyles.grid}>
                    {gridTiles.map((t, i) => (
                        <View key={t.key} style={pageStyles.tileContainer}>
                            <ButtonsTile item={t} index={i} onPress={handleTilePress} />
                        </View>
                    ))}
                </View>
                {wideTile && (
                    <>
                        <View style={pageStyles.wideTileWrapper}>
                            <ButtonsTile item={wideTile} index={4} onPress={handleTilePress} />
                        </View>
                    </>
                )}

            </ScrollView>
            <Navbar currentRoute={"Home"}/>
        </SafeAreaView>
    );
}

export default HomePageCadets;