import React from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import {pageStyles, TILES} from "@/src/constants/home-page.style";
import {StatusBar, TouchableOpacity} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {ScrollView, View, Text } from "tamagui";
import ButtonsTile from "@/src/components/cadets/tasks/home-page/ButtonsTile";
import {colors} from "@/src/constants/style";
import Navbar from "@/src/components/cadets/Navbar";
import {useNavigation} from "@react-navigation/native";

function HomePageCadets() {

    const gridTiles = TILES.slice(0, 4);
    const wideTile = TILES[4];
    const navigation = useNavigation();

    const handleChatPress= () => console.log('Chat / messages pressed')
    const handleTilePress = (key: string) => {
        const tile = TILES.find(tile => tile.key === key);
        if (tile && tile.pageName) {
            navigation.navigate(tile.pageName);
        } else {
            console.log('Tile pressed:', key);
        }
    };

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