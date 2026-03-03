import {createNativeStackNavigator} from "@react-navigation/native-stack";
import HomePageCadets from "@/src/pages/cadets/HomePage";
import TasksPageCadets from "@/src/pages/cadets/TasksPage";
import {useDirection} from "@/src/navigation/NavigationDirection";
import CadetCalendarPage from "@/src/pages/cadets/CalendarPage";
import SteeringCertificatesPage from "@/src/pages/cadets/SteeringCertificatesPage";
import TaskAttempt from "@/src/models/TaskAttempt";
import Task from "@/src/models/Task";


interface SteeringCertificatesParams {
    allSteeringTasks: Task[]
    allAttempts: TaskAttempt[]
}

export type RootStackParamList = {
    Home: undefined;
    Tasks: undefined;
    Settings: undefined;
    Chat: undefined;
    SteeringCertificates: SteeringCertificatesParams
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
            <Stack.Screen name="SteeringCertificates" component={SteeringCertificatesPage}
                          options={() => ({
                              headerShown: true, headerTitle: "",
                          })}/>
            {/*<Stack.Screen name="Chat" component={ChatPage} />*/}
            <Stack.Screen name="Tasks" component={TasksPageCadets} />
        </Stack.Navigator>
    );
}

export default MainStack;