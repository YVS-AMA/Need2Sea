import {TouchableOpacity,Text, Image, View} from "react-native";
import {colors, styles} from "@/src/constants/style";
import {Ionicons} from "@expo/vector-icons";

interface ProfileButtonProps {
    name: string,
    imageUrl?: string,
    onPress?: () => void,
}

function ProfileButton({ name, imageUrl, onPress }: ProfileButtonProps) {
    return (
        <TouchableOpacity style={styles.profileButton}
                          onPress={onPress}>
            <View style={styles.profileImageContainer}>
                {imageUrl ? (
                    <Image source={{uri: imageUrl}}  style={{width: 40, height: 40, borderRadius: 20}}/>
                ) : (
                    <Ionicons name="person" size={24} color={colors.primary}/>
                )}
            </View>
            <Text style={styles.profileName}>{name}</Text>
        </TouchableOpacity>
    );
}

export default ProfileButton;