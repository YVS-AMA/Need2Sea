import {useDirection} from "@/src/navigation/NavigationDirection";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import TasksPage from "@/src/pages/TasksPage";
import TaskDetailsPage from "@/src/pages/TaskDetailsPage";
import HomePage from "@/src/pages/hydrography/HomePage";
import ProfilePage from "@/src/pages/ProfilePage";

export type HydrographyMainStackParamList = {
    Home: undefined;
    Profile: undefined;
    Tasks: undefined;
    TaskDetails: { taskId: string };
}

const Stack = createNativeStackNavigator<HydrographyMainStackParamList>();

function HydrographyMainStack() {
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
            <Stack.Screen name="Home" component={HomePage} />
            <Stack.Screen name="Profile" component={ProfilePage} />
            <Stack.Screen name={"Tasks"} component={TasksPage}/>
            <Stack.Screen name="TaskDetails" component={TaskDetailsPage} />

        </Stack.Navigator>
    )
}

export default HydrographyMainStack;