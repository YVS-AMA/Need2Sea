import React from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import { pageStyles, TILES } from "@/src/constants/home-page.style";
import { StatusBar, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ScrollView, View, Text } from "tamagui";
import ButtonsTile from "@/src/components/cadets/tasks/home-page/ButtonsTile";
import { colors } from "@/src/constants/style";
import Navbar from "@/src/components/cadets/Navbar";
import { useNavigation } from "@react-navigation/native";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CadetMainStackParamList } from "@/src/navigation/MainStack";
import Journey from "@/src/models/Journey";
import { useEffect, useState, useMemo } from "react";
import { Q } from "@nozbe/watermelondb";

function HomePageCadets() {
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();
    const database = useDatabase();
    const [hasActiveJourney, setHasActiveJourney] = useState<boolean>(true);

    useEffect(() => {
        const checkJourneys = async () => {
            const count = await database.get<Journey>("journeys").query().fetchCount();
            if (count === 0) {
                navigation.replace("CreateJourney", { isFirstJourney: true });
                return;
            }

            const activeJourneysCount = await database.get<Journey>("journeys")
                .query(Q.where("is_active", true))
                .fetchCount();
            setHasActiveJourney(activeJourneysCount > 0);
        };
        checkJourneys();
    }, [database, navigation]);

    const displayedTiles = useMemo(() => {
        if (hasActiveJourney) {
            return TILES;
        }
        return TILES.filter(tile => tile.availableInOverview);
    }, [hasActiveJourney]);

    const { gridTiles, wideTile, otherTiles } = useMemo(() => {
        const tiles = [...displayedTiles];
        let gridTiles = [];
        let wideTile = null;
        let otherTiles = [];

        if (tiles.length % 2 !== 0) {
            // If odd number of tiles, make the last one wide
            wideTile = tiles.pop();
        }

        gridTiles = tiles.slice(0, 4);
        otherTiles = tiles.slice(4);

        return { gridTiles, wideTile, otherTiles };
    }, [displayedTiles]);

    const handleChatPress = () => console.log('Chat / messages pressed');
    const handleTilePress = (key: string) => {
        const tile = TILES.find(tile => tile.key === key);
        if (tile && tile.pageName) {
            navigation.navigate(tile.pageName as any);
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
                <Text style={pageStyles.sectionLabel}>
                    {hasActiveJourney ? "Quick Access" : "Overview"}
                </Text>

                <View style={pageStyles.grid}>
                    {gridTiles.map((t, i) => (
                        <View key={t.key} style={pageStyles.tileContainer}>
                            <ButtonsTile item={t} index={i} onPress={handleTilePress} />
                        </View>
                    ))}
                </View>
                {wideTile && (
                    <View style={pageStyles.wideTileWrapper}>
                        <ButtonsTile item={wideTile} index={gridTiles.length} onPress={handleTilePress} />
                    </View>
                )}

                {otherTiles.length > 0 && (
                    <View style={pageStyles.grid} marginTop={18}>
                        {otherTiles.map((t, i) => (
                            <View key={t.key} style={pageStyles.tileContainer}>
                                <ButtonsTile item={t} index={i + gridTiles.length + (wideTile ? 1 : 0)} onPress={handleTilePress} />
                            </View>
                        ))}
                    </View>
                )}
            </ScrollView>
            <Navbar currentRoute={"Home"} />
        </SafeAreaView>
    );
}

export default HomePageCadets;