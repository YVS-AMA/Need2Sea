import {ActivityIndicator, TouchableOpacity} from "react-native";
import { View, Text } from "tamagui";
import {colors} from "@/src/constants/style";
import {BadgeCheck, CirclePlus} from "@tamagui/lucide-icons";
import {steeringPageStyle} from "@/src/constants/steering-page.style";

interface EntryFormProps {
    onSave: () => void;
    onAdd: () => void;
    isSaving: boolean;
    canAddNew: boolean;
}

function EntryFormVoyage({onSave, onAdd, isSaving, canAddNew}: EntryFormProps) {

    return (
        <View style={{gap: 12, marginTop: 10 }}>
            <TouchableOpacity style={[steeringPageStyle.saveBtn, isSaving && { opacity: 0.7 }, { height: 56 }]}
                              onPress={onSave} disabled={isSaving} activeOpacity={0.8}
            >
                {isSaving ? (
                    <ActivityIndicator color={colors.white} />
                ) : (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <BadgeCheck color={colors.white} size={22} />
                        <Text style={[steeringPageStyle.saveBtnText, { fontSize: 17 }]}>
                            Save Steering Record
                        </Text>
                    </View>
                )}
            </TouchableOpacity>

            {canAddNew && (
                <TouchableOpacity style={[steeringPageStyle.addBtn, { height: 50, borderColor: colors.secondary }]}
                                  onPress={onAdd} activeOpacity={0.75}
                >
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <CirclePlus color={colors.secondary} size={20} />
                        <Text style={steeringPageStyle.addBtnText}>
                            Log Another Entry
                        </Text>
                    </View>
                </TouchableOpacity>
            )}
        </View>
    );

}

export default EntryFormVoyage;