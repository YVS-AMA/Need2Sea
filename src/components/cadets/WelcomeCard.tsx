import {View, Text} from "react-native";
import {globalStyles} from "@/src/constants/style";

interface WelcomeCardProps {
    userName: string;
    subtitle?: string;
}

function WelcomeCard({userName, subtitle = 'Ready for the sea'}: WelcomeCardProps) {
    return (
        <View style={globalStyles.emptyContainer}>
            <Text style={globalStyles.sectionTitle}>Welcome Back, {userName}!</Text>
            <Text style={globalStyles.activitySubtitle}>{subtitle}</Text>
        </View>
    )
}

export default WelcomeCard;