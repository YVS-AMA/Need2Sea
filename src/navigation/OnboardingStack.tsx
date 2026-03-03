import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileCreationPage from "@/src/pages/cadets/onboarding/ProfileCreationPage";
import WelcomePage from "@/src/pages/cadets/onboarding/WelcomePage";

const Stack = createNativeStackNavigator();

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
                component={ProfileCreationPage}
            />
        </Stack.Navigator>
    );
}