import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomePageCadets from "@/src/pages/cadets/HomePage";
import TasksPageCadets from "@/src/pages/cadets/TasksPage";
import { useDirection } from "@/src/navigation/NavigationDirection";
import JourneysPage from "@/src/pages/cadets/JourneysPage";
import CreateJourneyPage from "@/src/pages/cadets/CreateJourneyPage";
import JourneyPage from "@/src/pages/cadets/JourneyPage";
import ShipInformationPage from "@/src/pages/cadets/ShipInformationPage";

export type RootStackParamList = {
    Home: undefined;
    Tasks: undefined;
    Settings: undefined;
    ShipInformation: undefined;
    CreateJourney: undefined;
    Journey: { journeyId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function MainStack() {
    const { direction } = useDirection();
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                gestureEnabled: true,
                gestureDirection: "horizontal",
                animation: direction,
            }}
            initialRouteName="Home"
        >
            <Stack.Screen name="Settings" component={JourneysPage} />
            <Stack.Screen name="Home" component={HomePageCadets} />
            <Stack.Screen name="Tasks" component={TasksPageCadets} />

            <Stack.Screen name="ShipInformation" component={ShipInformationPage} />

            <Stack.Screen name="CreateJourney" component={CreateJourneyPage} />
            <Stack.Screen name="Journey" component={JourneyPage} />
        </Stack.Navigator>
    );
}

export default MainStack;