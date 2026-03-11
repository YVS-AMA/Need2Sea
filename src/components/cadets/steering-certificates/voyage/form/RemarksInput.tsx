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
        <View style={{gap: 8}}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{fontSize: 11, fontWeight: '700', color: colors.textSecondary }}>
                    REMARKS
                </Text>
                <Text style={{fontSize: 11, color: value.length >= charLimit ? colors.danger : colors.textMuted }}>
                    {value.length} / {charLimit}
                </Text>
            </View>
            <TextInput style={[steeringPageStyle.textarea, { minHeight: 100, fontSize: 15, padding: 15 }]}
                       multiline maxLength={charLimit} placeholder="Weather, course headings, observations..."
                       placeholderTextColor={colors.textMuted} value={value} onChangeText={onChangeText}
                       textAlignVertical="top"
            />
        </View>
    );
}
export default RemarksInput;