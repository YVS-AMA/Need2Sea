import { ArrowDown } from "@tamagui/lucide-icons";
import {View, Text} from "tamagui";
import {TextInput} from "react-native";
import {colors} from "@/src/constants/style";

export interface RouteValue {
    fromCity:    string;
    fromCountry: string;
    toCity:      string;
    toCountry:   string;
}

interface RouteInputProps {
    value: RouteValue,
    onChange: (next: RouteValue) => void
}

function RouteField({label, placeholder, value, onChange, flex = 1}:
                    { label: string, placeholder: string, value: string, onChange: (v: string) => void, flex?: number })
{
    return (
        <View style={{gap: 4, flex}}>
            <Text style={{fontSize: 9, letterSpacing: 0.8}}>
                {label}
            </Text>
            <TextInput style={{ borderWidth: 1.5, borderColor: colors.border,
                borderRadius: 10, paddingHorizontal: 11, paddingVertical: 9, fontSize: 14,
                fontWeight: '500', color: colors.textPrimary, backgroundColor: colors.surface}}
                       placeholder={placeholder} placeholderTextColor={colors.accent} value={value}
                       onChangeText={onChange} autoCapitalize="words"
                       accessibilityLabel={label}
            />
        </View>
    )
}

function RouteInput({value, onChange}: RouteInputProps) {
    const set = (key: keyof RouteValue) => (v: string) =>
        onChange({...value, [key]: v})

    return (
        <View style={{gap: 1}}>
            <View style={{gap: 1}}>
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 1 }}>
                    <View style={[{width: 8, height: 8, borderRadius: 4, backgroundColor: colors.secondary}]}/>
                    <Text style={{fontSize: 11, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase',
                        letterSpacing: 0.8}}>
                        From
                    </Text>
                </View>
                <View style={{flexDirection: 'row', gap: 2}}>
                    <RouteField label="City" placeholder="Antwerp" value={value.fromCity}
                                onChange={set('fromCity')} flex={2}/>
                    <RouteField label="Country" placeholder="BE" value={value.fromCountry}
                                onChange={set('fromCountry')} flex={1}/>
                </View>
            </View>

            <View style={{flexDirection: 'row', alignItems: 'center', paddingLeft: 1, gap: 1,
                paddingVertical: 1}}>
                <View style={{flex: 1, height: 1, backgroundColor: colors.border}}/>
                <ArrowDown/>
                <View style={{flex: 1, height: 1, backgroundColor: colors.border}}/>
            </View>

            <View style={{gap: 1}}>
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 1 }}>
                    <View style={{width: 8, height: 8, borderRadius: 4, backgroundColor: colors.secondary}}/>
                    <Text style={{fontSize: 11, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase',
                        letterSpacing: 0.8}}>
                        To
                    </Text>
                </View>
                <View style={{flexDirection: 'row', gap: 2}}>
                    <RouteField label="City" placeholder="Rotterdam" value={value.toCity}
                                onChange={set('toCity')} flex={2}/>
                    <RouteField label="Country" placeholder="NL" value={value.toCountry}
                                onChange={set('toCountry')} flex={1}/>
                </View>
            </View>
        </View>
    );
}

export default RouteInput;