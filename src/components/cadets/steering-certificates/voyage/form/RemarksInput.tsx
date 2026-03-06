import {View, Text} from "tamagui";
import {TextInput} from "react-native";
import {colors} from "@/src/constants/style";
import {steeringPageStyle} from "@/src/constants/steering-page.style";

interface RemarksInputProps {
    value: string;
    onChangeText: (text: string) => void;
}

function RemarksInput({ value, onChangeText }: RemarksInputProps) {
    const charLimit = 300;
    return (
        <View style={steeringPageStyle.wrapper}>
            <View style={steeringPageStyle.labelRow}>
                <Text style={steeringPageStyle.label}>
                    Remarks
                </Text>
                <Text style={steeringPageStyle.counter}>
                    {value.length} / {charLimit}
                </Text>
            </View>
            <TextInput style={steeringPageStyle.textarea} multiline
                       maxLength={charLimit} numberOfLines={4}
                       placeholder="Weather conditions, supervisor name, course headings, any observations?"
                       placeholderTextColor={colors.surface}
                       value={value}
                       onChangeText={onChangeText} textAlignVertical="top" accessibilityLabel="Remarks"
            />
        </View>
    );
}
export default RemarksInput;