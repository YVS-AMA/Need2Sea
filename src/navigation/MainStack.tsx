import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack";
import HomePageCadets from "@/src/pages/cadets/HomePage";
import TasksPageCadets from "@/src/pages/cadets/TasksPage";
import {useDirection} from "@/src/navigation/NavigationDirection";
import CadetCalendarPage from "@/src/pages/cadets/CalendarPage";
import SteeringCertificatesPage from "@/src/pages/cadets/SteeringCertificatesPage";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import SteeringRecordPage from "@/src/pages/cadets/SteeringRecordPage";
import {useDatabase} from "@nozbe/watermelondb/hooks";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import {colors} from "@/src/constants/style";


interface SteeringCertificatesParams {
    allSteeringTasks: Task[]
    allAttempts: TaskAttempt[]
}

interface SteeringRecordParams {
    voyageType: VoyageType;
}


export type RootStackParamList = {
    Home: undefined,
    Tasks: undefined,
    Settings: undefined,
    Chat: undefined,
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
            {/*<Stack.Screen name="Chat" component={ChatPage} />*/}
            <Stack.Screen name="SteeringRecord" component={SteeringRecordScreen}
                          options={{ headerShown: false }}
            />

            <Stack.Screen name="Tasks" component={TasksPageCadets} />
        </Stack.Navigator>
    );
}

export default MainStack;