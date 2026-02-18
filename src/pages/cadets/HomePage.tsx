import React, {useState} from 'react';
import {View, SafeAreaView, StatusBar, Animated} from 'react-native';
import {styles} from "@/src/constants/style";
import Navbar from "@/src/components/cadets/Navbar";
import ProfileButton from "@/src/components/cadets/ProfileButton";
import CadetTasksCard from "@/src/components/cadets/tasks/CadetTasksCard";
import {CadetTask} from "@/src/model/cadets/tasks";
import WelcomeCard from "@/src/components/cadets/WelcomeCard";

function HomePageCadets() {

    const [undoneTasks] = useState<CadetTask[]>([
        {
            id: '1',
            title: 'Complete Flight Log',
            status: 'Started',
            completed: false,
            isFavorite: true
        },
        {
            id: '2',
            title: 'Aerodynamics Exam',
            description: 'Blah blah blah something cool.',
            status: 'Undone',
            completed: false,
            isFavorite: false
        },
        {
            id: '3',
            title: 'Aerodynamics Blah',
            description: 'Blah blah blah something cool.',
            status: 'Signed',
            completed: true,
            isFavorite: true
        },
        {
            id: '4',
            title: 'Deck Maintenance Assignment',
            // priority: 'medium',
            status:'unsigned',

            completed: false,
        },
        // {
        //     id: '4',
        //     title: 'Engine Room Familiarization',
        //     // priority: 'low',
        //     status: 'signed',
        //     completed: false,
        // },
    ]);

    const [doneTasks] = useState<CadetTask[]>([
        {
            id: '1',
            title: 'Complete Navigation Training',
            // priority: 'high',
            status: 'started',
            completed: false,
        },
        {
            id: '2',
            title: 'Safety Equipment Inspection',
            // priority: 'medium',
            status:'not-started',

            completed: false,
        },
        // {
        //     id: '3',
        //     title: 'Deck Maintenance Assignment',
        //     description: 'Complete assigned deck maintenance tasks',
        //     // priority: 'medium',
        //     status:'unsigned',
        //
        //     completed: false,
        // },
        // {
        //     id: '4',
        //     title: 'Engine Room Familiarization',
        //     description: 'Tour and document engine room systems',
        //     // priority: 'low',
        //     status: 'signed',
        //     completed: false,
        // },
    ]);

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

    const handleSeeMoreUndone =  () => {
        console.log('See more unndone');
    }

    const handleSeeMoreDone  = () => {
        console.log('See more of the done tasks');
    }

    const handleTaskPress = (task: CadetTask) => {
        console.log('Task pressed:', task.id);
    };


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <ProfileButton name="Aletincy Popnova" onPress={handleProfilePress} />
            </View>

            <Animated.ScrollView
                style={styles.content}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}>
                <WelcomeCard userName="Aletincy" subtitle="Ready for the sea" />

                <CadetTasksCard
                    title="Undone Tasks"
                    tasks={undoneTasks}
                    maxVisible={3}
                    onSeeMore={handleSeeMoreUndone}
                    onTaskPress={handleTaskPress}
                    emptyMessage="All tasks completed! Great job!"
                />

                <CadetTasksCard
                    title="Done Tasks"
                    tasks={doneTasks}
                    maxVisible={3}
                    onSeeMore={handleSeeMoreDone}
                    onTaskPress={handleTaskPress}
                    emptyMessage="No completed tasks yet"
                />
            </Animated.ScrollView>

            <Navbar
            activeTab="home"
            onCalendarPress={handleCalendarPress}
            onHomePress={handleHomePress}
            onTasksPress={handleTasksPress}/>
        </SafeAreaView>
    );
}

export default HomePageCadets;