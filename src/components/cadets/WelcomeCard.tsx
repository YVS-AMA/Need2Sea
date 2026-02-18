import {View, Text} from "react-native";
import {styles} from "@/src/constants/style";

interface WelcomeCardProps {
    userName: string;
    subtitle?: string;
}

function WelcomeCard({userName, subtitle = 'Ready for the sea'}: WelcomeCardProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome Back, {userName}!</Text>
            <Text style={styles.activitySubtitle}>{subtitle}</Text>
        </View>
    )
}

export default WelcomeCard;