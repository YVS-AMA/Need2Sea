import {View, Text} from "tamagui";
import {TextInput} from "react-native";
import {colors} from "@/src/constants/style";
import {steeringPageStyle} from "@/src/constants/steering-page.style";
import {CalendarDays} from "@tamagui/lucide-icons";

 export interface TimeValue {
    date: string,
    fromHour: string,
    toHour: string,
}

interface TimeInputProps {
    value: TimeValue,
    onChange: (value: TimeValue) => void,
}


function TimeInput({ value, onChange }: TimeInputProps) {
    const set =
        (key: keyof TimeValue) => (v: string) => onChange({...value, [key]: v})

    return(
        <View style={{gap: 15 }}>
            <View style={{gap: 8 }}>
                <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }}>
                    DATE
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background,
                    borderRadius: 12, paddingHorizontal: 12, borderWidth: 1, borderColor: colors.border }}>
                    <CalendarDays size={20} color={colors.primary} />
                    <TextInput style={{ flex: 1, height: 50, paddingHorizontal: 10, fontSize: 16,
                        color: colors.textPrimary, fontWeight: '600' }} placeholder="DD / MM / YYYY"
                               placeholderTextColor={colors.textMuted} value={value.date}
                               onChangeText={set('date')} keyboardType="numeric"
                    />
                </View>
            </View>

            <View style={{flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                <View style={{flex: 1, gap: 8 }}>
                    <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }}>
                        FROM
                    </Text>
                    <TextInput style={[steeringPageStyle.input, { height: 50, fontSize: 16 }]} placeholder="08:00"
                               placeholderTextColor={colors.textMuted} value={value.fromHour}
                               onChangeText={set('fromHour')} keyboardType="numeric"
                    />
                </View>
                <Text style={{ marginTop: 25, fontWeight: 'bold', color: colors.textMuted }}>
                    -
                </Text>
                <View style={{flex: 1, gap: 8 }}>
                    <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }}>
                        TILL
                    </Text>
                    <TextInput style={[steeringPageStyle.input, { height: 50, fontSize: 16 }]}
                               placeholder="12:00" placeholderTextColor={colors.textMuted}
                               value={value.toHour} onChangeText={set('toHour')} keyboardType="numeric"
                    />
                </View>
            </View>
        </View>
    )
}

export default TimeInput;