import ProfilePage from "@/src/pages/cadets/ProfilePage";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import HomePageSupervisor from "@/src/pages/supervisors/HomePage";


export type SupervisorMainStackParamList = {
    Home: undefined;
    Profile: undefined;
};

const Stack = createNativeStackNavigator<SupervisorMainStackParamList>();

function SupervisorMainStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                gestureEnabled: true,
                gestureDirection: "horizontal",
            }}
            initialRouteName="Home"
        >
            <Stack.Screen name="Home" component={HomePageSupervisor}/>
            <Stack.Screen name="Profile" component={ProfilePage}/>
        </Stack.Navigator>
    );
}

export default SupervisorMainStack;