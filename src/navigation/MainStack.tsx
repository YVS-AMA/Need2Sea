import {createNativeStackNavigator} from "@react-navigation/native-stack";
import HomePageCadets from "@/src/pages/cadets/HomePage";
import TasksPageCadets from "@/src/pages/cadets/TasksPage";
import {View} from "tamagui";
import Navbar from "@/src/components/cadets/Navbar";
import CadetCalendarPage from "@/src/pages/cadets/CalendarPage";

export type RootStackParamList = {
    Home: undefined;
    Tasks: undefined;
    Calendar: undefined;
}

export const TAB_ORDER: (keyof RootStackParamList)[] = ["Calendar", "Home", "Tasks"];

const Stack = createNativeStackNavigator<RootStackParamList>();

function MainStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                gestureEnabled: true,
                gestureDirection: "horizontal",
                animation: "slide_from_right",
            }}
            initialRouteName="Home"
        >
            <Stack.Screen name="Calendar" component={CadetCalendarPage}/>
            <Stack.Screen name="Home" component={HomePageCadets} />
            <Stack.Screen name="Tasks" component={TasksPageCadets} />
        </Stack.Navigator>
    );
}

export default MainStack;