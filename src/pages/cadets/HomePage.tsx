import React from 'react';
import {View, Text, SafeAreaView, StatusBar, Animated} from 'react-native';
import ScrollView = Animated.ScrollView;
import {styles} from "@/src/constants/style";
import Navbar from "@/src/components/cadets/Navbar";
import ProfileButton from "@/src/components/cadets/ProfileButton";

function HomePageCadets() {

    const handleProfilePress = () => {
        console.log('Profile pressed');
    };

    const handleCalendarPress = () => {
        console.log('Calendar pressed');
    };

    const handleHomePress = () => {
        console.log('Home pressed');
    };

    const handleTasksPress = () => {
        console.log('Tasks pressed');
    };


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <ProfileButton name="Aletincy Popnova" onPress={handleProfilePress}/>
            </View>

            <ScrollView
                style={styles.content}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}>

                <View style={styles.welcomeCard}>
                    <Text style={styles.welcomeTitle}>Welcome Back, Cadet!</Text>
                    <Text style={styles.welcomeSubtitle}>Ready for the sea</Text>
                </View>
            </ScrollView>

            <Navbar
            activeTab="home"
            onCalendarPress={handleCalendarPress}
            onHomePress={handleHomePress}
            onTasksPress={handleTasksPress}/>
        </SafeAreaView>
    );
}

export default HomePageCadets;