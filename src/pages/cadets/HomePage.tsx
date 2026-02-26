import React from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import ProfileButton from "@/src/components/cadets/ProfileButton";
import WelcomeCard from "@/src/components/cadets/WelcomeCard";
import {pageStyles, TILES} from "@/src/constants/home-page.style";
import {StatusBar, TouchableOpacity} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {ScrollView, View, Text } from "tamagui";
import ButtonsTile from "@/src/components/cadets/tasks/home-page/ButtonsTile";
import {colors} from "@/src/constants/style";

function HomePageCadets() {
    const handleProfilePress = () => console.log('Profile pressed')
    const handleChatPress= () => console.log('Chat / messages pressed')
    const handleTilePress= (key: string) => console.log('Tile pressed:', key)

    const gridTiles = TILES.slice(0, 4);
    const wideTile = TILES[4];


    return (
        <SafeAreaView style={pageStyles.safe}>
            <StatusBar barStyle="dark-content" />

            <View style={pageStyles.header}>
                <ProfileButton name="Aletincy Popnova" onPress={handleProfilePress} />
                <TouchableOpacity style={pageStyles.chatBtn} onPress={handleChatPress} activeOpacity={0.75}>
                    <Ionicons name="chatbubble-ellipses" size={18} color={colors.secondary} />
                    <View style={pageStyles.unreadDot} />
                </TouchableOpacity>
            </View>

            <ScrollView style={pageStyles.scroll} contentContainerStyle={pageStyles.scrollContent} showsVerticalScrollIndicator={false}>
                <WelcomeCard userName="Aletincy" subtitle="Ready for the sea" />

                <Text style={pageStyles.sectionLabel}>Quick Access</Text>

                <View style={pageStyles.grid}>
                    {gridTiles.map((t, i) => (
                        <View key={t.key} style={pageStyles.tileContainer}>
                            <ButtonsTile item={t} index={i} onPress={handleTilePress} />
                        </View>
                    ))}
                </View>

                {wideTile && (
                    <View style={pageStyles.wideTileWrapper}>
                        <ButtonsTile item={wideTile} index={4} onPress={handleTilePress} />
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

export default HomePageCadets;