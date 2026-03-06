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
        <View style={steeringPageStyle.wrapper}>
            <TouchableOpacity style={[steeringPageStyle.saveBtn, isSaving && steeringPageStyle.disabled]}
                              onPress={onSave} disabled={isSaving}
                              accessibilityRole="button" accessibilityLabel="Save steering record"
                              activeOpacity={0.8}
            >
                {isSaving ? (
                    <ActivityIndicator color={colors.white} />
                ) : (
                    <View style={steeringPageStyle.btnInner}>
                        <BadgeCheck/>
                        <Text style={steeringPageStyle.saveBtnText}>
                            Save Record
                        </Text>
                    </View>
                )}
            </TouchableOpacity>

            <TouchableOpacity style={[steeringPageStyle.addBtn, !canAddNew && steeringPageStyle.disabled]}
                              onPress={onAdd} disabled={!canAddNew}
                              accessibilityRole="button" accessibilityLabel="Add new steering entry"
                              activeOpacity={0.75}
            >
                <View style={steeringPageStyle.btnInner}>
                    <CirclePlus/>
                    <Text style={steeringPageStyle.addBtnText}>
                        Add New Entry
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    );

}

export default EntryFormVoyage;