import { NativeStackScreenProps} from "@react-navigation/native-stack";
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack";
import HomePageCadets from "@/src/pages/cadets/HomePage";
import TasksPageCadets from "@/src/pages/cadets/TasksPage";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import SteeringRecordPage from "@/src/pages/cadets/SteeringRecordPage";
import {useDatabase} from "@nozbe/watermelondb/hooks";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import { useDirection } from "@/src/navigation/NavigationDirection";
import JourneysPage from "@/src/pages/cadets/JourneysPage";
import CreateJourneyPage from "@/src/pages/cadets/CreateJourneyPage";
import JourneyPage from "@/src/pages/cadets/JourneyPage";
import ShipInformationPage from "@/src/pages/cadets/ShipInformationPage";
import ProfilePage from "@/src/pages/ProfilePage";
import {colors} from "@/src/constants/style";
import SteeringCertificatesPage from "@/src/pages/cadets/SteeringCertificatesPage";



interface SteeringCertificatesParams {
    allSteeringTasks: Task[]
    allAttempts: TaskAttempt[]
}

interface SteeringRecordParams {
    voyageType: VoyageType;
}


export type CadetMainStackParamList = {
    Home: undefined;
    Tasks: undefined;
    Journeys: undefined;
    ShipInformation: undefined;
    CreateJourney: { isFirstJourney?: boolean };
    Journey: { journeyId: string };
    Profile: undefined;
    SteeringCertificates: SteeringCertificatesParams,
    SteeringRecord: SteeringRecordParams;
}

type SteeringRecordScreenProps = NativeStackScreenProps<RootStackParamList, 'SteeringRecord'>;

function SteeringRecordScreen({ route, navigation }: SteeringRecordScreenProps) {
    const database = useDatabase();
    return (
        <SteeringRecordPage
            database={database}
            voyageType={route.params.voyageType}
            onBack={() => navigation.goBack()}
        />
    );
}

const Stack = createNativeStackNavigator<CadetMainStackParamList>();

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
            <Stack.Screen name="Journeys" component={JourneysPage} />
            <Stack.Screen name="Home" component={HomePageCadets} />
            <Stack.Screen name="SteeringCertificates"
                          component={SteeringCertificatesPage}
                          options={{
                              headerShown: true,
                              headerTitle: "Overview",
                              headerShadowVisible: false,
                              headerStyle: { backgroundColor: colors.white },
                              headerTintColor: colors.primary
                          }}
            />
            <Stack.Screen name="SteeringRecord" component={SteeringRecordScreen}
                          options={{ headerShown: false }}
            />

            <Stack.Screen name="Tasks" component={TasksPageCadets} />
            <Stack.Screen name="ShipInformation" component={ShipInformationPage} />
            <Stack.Screen name="CreateJourney" component={CreateJourneyPage} />
            <Stack.Screen name="Journey" component={JourneyPage} />
            <Stack.Screen name="Profile" component={ProfilePage} />
        </Stack.Navigator>
    );
}

export default MainStack;