import {createNativeStackNavigator} from "@react-navigation/native-stack";
import HomePageCadets from "@/src/pages/cadets/HomePage";
import TasksPageCadets from "@/src/pages/cadets/TasksPage";
import CadetCalendarPage from "@/src/pages/cadets/CalendarPage";
import {useDirection} from "@/src/navigation/NavigationDirection";

export type RootStackParamList = {
    Home: undefined;
    Tasks: undefined;
    Settings: undefined;
}
export const TAB_ORDER: (keyof RootStackParamList)[] = ["Settings", "Home", "Tasks"];

const Stack = createNativeStackNavigator<RootStackParamList>();

function MainStack() {
    const { direction } = useDirection();
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                gestureEnabled: true,
                gestureDirection: "horizontal",
                animation: direction
            }}
            initialRouteName="Home"
        >
            <Stack.Screen name="Settings" component={CadetCalendarPage}/>
            <Stack.Screen name="Home" component={HomePageCadets} />
            <Stack.Screen name="Tasks" component={TasksPageCadets} />
        </Stack.Navigator>
    );
}

export default MainStack;