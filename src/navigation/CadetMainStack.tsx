import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack";
import HomePageCadets from "@/src/pages/cadets/HomePage";
import TasksPageCadets from "@/src/pages/TasksPage";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import SteeringRecordPage from "@/src/pages/cadets/steering/SteeringRecordPage";
import {useDatabase} from "@nozbe/watermelondb/hooks";
import { useDirection } from "@/src/navigation/NavigationDirection";
import JourneysPage from "@/src/pages/cadets/journey/JourneysPage";
import CreateJourneyPage from "@/src/pages/cadets/journey/CreateJourneyPage";
import JourneyPage from "@/src/pages/cadets/journey/JourneyPage";
import ShipInformationPage from "@/src/pages/cadets/ShipInformationPage";
import ProfilePage from "@/src/pages/ProfilePage";
import {colors} from "@/src/constants/style";
import SteeringCertificatesPage from "@/src/pages/cadets/SteeringCertificatesPage";
import TaskDetailsPage from "@/src/pages/cadets/TaskDetailsPage";
import CadetFeedbackPage from "@/src/pages/cadets/feedback/CadetFeedbackPage";
import SteeringCertificatesPage from "@/src/pages/cadets/steering/SteeringCertificatesPage";
import TaskDetailsPage from "@/src/pages/TaskDetailsPage";
import SteeringCertificatestTasksPage from "@/src/pages/cadets/steering/SteeringCertificatestTasksPage";


export type CadetMainStackParamList = {
    Home: undefined;
    Tasks: undefined;
    TaskDetails: { taskId: string };
    Journeys: undefined;
    ShipInformation: undefined;
    CreateJourney: { isFirstJourney?: boolean };
    Journey: { journeyId: string };
    Profile: undefined;
    SteeringCertificates: undefined;
    SteeringRecord: {voyageType: VoyageType};
    CadetFeedback: undefined;
    SteeringCertificatesTasks: undefined;
}

type SteeringRecordScreenProps = NativeStackScreenProps<CadetMainStackParamList, 'SteeringRecord'>;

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

function CadetMainStack() {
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
            <Stack.Screen name="SteeringCertificatesTasks" component={SteeringCertificatestTasksPage}/>

            <Stack.Screen name="Tasks" component={TasksPageCadets} />
            <Stack.Screen name="TaskDetails" component={TaskDetailsPage} />
            <Stack.Screen name="ShipInformation" component={ShipInformationPage} />
            <Stack.Screen name="CreateJourney" component={CreateJourneyPage} />
            <Stack.Screen name="Journey" component={JourneyPage} />
            <Stack.Screen name="CadetFeedback" component={CadetFeedbackPage}/>
            <Stack.Screen name="Profile" component={ProfilePage} />
        </Stack.Navigator>
    );
}

export default CadetMainStack;