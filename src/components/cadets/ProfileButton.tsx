import {TouchableOpacity,Text, Image, View} from "react-native";
import {colors, globalStyles} from "@/src/constants/style";
import {Ionicons} from "@expo/vector-icons";

interface ProfileButtonProps {
    name: string,
    imageUrl?: string,
    onPress?: () => void,
}

function ProfileButton({ name, imageUrl, onPress }: ProfileButtonProps) {
    return (
        <TouchableOpacity style={globalStyles.profileButton}
                          onPress={onPress}>
            <View style={globalStyles.profileAvatar}>
                {imageUrl ? (
                    <Image source={{uri: imageUrl}}  style={{width: 40, height: 40, borderRadius: 20}}/>
                ) : (
                    <Ionicons name="person" size={24} color={colors.primary}/>
                )}
            </View>
            <Text style={globalStyles.profileName}>{name}</Text>
        </TouchableOpacity>
    );
}

export default ProfileButton;