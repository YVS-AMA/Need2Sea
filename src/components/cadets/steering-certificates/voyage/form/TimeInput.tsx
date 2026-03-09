import {View, Text} from "tamagui";
import {TextInput} from "react-native";
import {colors} from "@/src/constants/style";
import {steeringPageStyle} from "@/src/constants/steering-page.style";
import {CalendarDays, Clock} from "@tamagui/lucide-icons";

 export interface TimeValue {
    date: string,
    fromHour: string,
    toHour: string,
}

interface TimeInputProps {
    value: TimeValue,
    onChange: (value: TimeValue) => void,
}

function FormField({label, placeholder, value, onChange, flex = 1}: {
    label: string, placeholder: string,
    value: string, onChange: (v: string) => void, flex?: number }) {
    return (
        <View style={{gap: 4, flex: flex}}>
            <Text style={{fontSize: 9, letterSpacing: 0.8}}>
                {label}
            </Text>
            <TextInput style={steeringPageStyle.input}
                       placeholder={placeholder} placeholderTextColor={colors.surface}
                       value={value} onChangeText={onChange}
                       keyboardType="numeric" accessibilityLabel={label}
            />
        </View>
    );
}

function TimeInput({ value, onChange }: TimeInputProps) {
    const set =
        (key: keyof TimeValue) => (v: string) => onChange({...value, [key]: v})

    return(
        <View style={steeringPageStyle.wrapper}>
            <View style={{flexDirection: 'row', alignItems: 'flex-end', gap: 2}}>
                <CalendarDays/>
                <View style={{flex: 1}}>
                    <Text style={{fontSize: 9, marginBottom: 2 }}>
                        Date
                    </Text>
                    <TextInput style={{fontSize: 15, fontWeight: '600', color: colors.textPrimary}} placeholder="DD / MM / YYYY"
                               placeholderTextColor={colors.surface} value={value.date}
                               onChangeText={set('date')} keyboardType="numeric"
                               accessibilityLabel="Date"
                    />

                </View>
            </View>

            <View style={{flexDirection: 'row', alignItems: 'flex-end', gap: 2 }}>
                <Clock/>
                <FormField label="From" placeholder="08:00" value={value.fromHour} onChange={set('fromHour')} />
                <View >
                    <Text>–</Text></View>
                <FormField label="Till" placeholder="16:00" value={value.toHour} onChange={set('toHour')} />
            </View>

        </View>
    )
}

export default TimeInput;