import ProfilePage from "@/src/pages/ProfilePage";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import HomePageSupervisor from "@/src/pages/supervisors/HomePage";
import ScanPage from "@/src/pages/supervisors/ScanPage";
import CaptainFeedbackPage from "@/src/pages/supervisors/CaptainFeedbackPage";


export type SupervisorMainStackParamList = {
    Home: undefined;
    Profile: undefined;
    Scan: undefined;
    CaptainFeedbackPage: { scannedPayload: string }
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
            <Stack.Screen name="CaptainFeedbackPage" component={CaptainFeedbackPage}/>
            <Stack.Screen name="Scan" component={ScanPage}/>
        </Stack.Navigator>
    );
}

export default SupervisorMainStack;