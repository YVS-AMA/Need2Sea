import {ArrowDown, MapPin} from "@tamagui/lucide-icons";
import {View, Text} from "tamagui";
import {TextInput} from "react-native";
import {colors} from "@/src/constants/style";
import {steeringPageStyle} from "@/src/constants/steering-page.style";

export interface RouteValue {
    fromCity: string;
    fromCountry: string;
    toCity: string;
    toCountry: string;
}

interface RouteInputProps {
    value: RouteValue,
    onChange: (next: RouteValue) => void
}

function RouteField({label, placeholder, value, onChange, flex = 1}:
                    { label: string, placeholder: string, value: string, onChange: (v: string) => void, flex?: number })
{
    return (
        <View style={{gap: 6, flex }}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary, textTransform: 'uppercase' }}>
                {label}
            </Text>
            <TextInput style={[steeringPageStyle.input, { textAlign: 'left', height: 50, paddingHorizontal: 15 }]}
                       placeholder={placeholder} placeholderTextColor={colors.textMuted} value={value}
                       onChangeText={onChange} autoCapitalize="words"
            />
        </View>
    )
}

function RouteInput({value, onChange}: RouteInputProps) {
    const set = (key: keyof RouteValue) => (v: string) =>
        onChange({...value, [key]: v})

    return (
        <View style={{gap: 16 }}>
            <View style={{gap: 10 }}>
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <MapPin size={18} color={colors.secondary} />
                    <Text style={{ fontWeight: '800', color: colors.primary }}>DEPARTURE</Text>
                </View>
                <View style={{flexDirection: 'row', gap: 12 }}>
                    <RouteField label="City" placeholder="e.g. Antwerp" value={value.fromCity}
                                onChange={set('fromCity')} flex={2} />
                    <RouteField label="Country" placeholder="BE" value={value.fromCountry}
                                onChange={set('fromCountry')} flex={1} />
                </View>
            </View>

            <View style={{ alignItems: 'center', marginVertical: -8 }}>
                <View style={{ backgroundColor: colors.accent, padding: 8, borderRadius: 20 }}>
                    <ArrowDown size={16} color={colors.white} />
                </View>
            </View>

            <View style={{ gap: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <MapPin size={18} color={colors.danger} />
                    <Text style={{ fontWeight: '800', color: colors.primary }}>ARRIVAL</Text>
                </View>
                <View style={{flexDirection: 'row', gap: 12 }}>
                    <RouteField label="City" placeholder="e.g. Rotterdam" value={value.toCity}
                                onChange={set('toCity')} flex={2} />
                    <RouteField label="Country" placeholder="NL" value={value.toCountry}
                                onChange={set('toCountry')} flex={1} />
                </View>
            </View>
        </View>
    );
}

export default RouteInput;