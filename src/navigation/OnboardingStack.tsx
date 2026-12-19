import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CreateProfilePage from "@/src/pages/cadets/onboarding/CreateProfilePage";
import WelcomePage from "@/src/pages/cadets/onboarding/WelcomePage";

export type OnboardingStackParamList = {
    Welcome: undefined;
    CreateProfile: undefined;
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export default function OnboardingStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                gestureEnabled: true,
                gestureDirection: "horizontal",
                animation: "slide_from_right"
        }}
            initialRouteName="Welcome"
        >
            <Stack.Screen
                name="Welcome"
                component={WelcomePage}
            />
            <Stack.Screen
                name="CreateProfile"
                component={CreateProfilePage}
            />
        </Stack.Navigator>
    );
}