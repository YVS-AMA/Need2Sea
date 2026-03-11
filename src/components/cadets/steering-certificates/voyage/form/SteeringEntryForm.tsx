import {VoyageType} from "@/src/models/voyages/VoyageType";
import {useVoyageActions} from "@/src/hooks/cadets/useVoyage";
import {View, Text} from "tamagui";
import TimeInput, { TimeValue } from "./TimeInput";
import RemarksInput from "@/src/components/cadets/steering-certificates/voyage/form/RemarksInput";
import EntryFormVoyage from "@/src/components/cadets/steering-certificates/voyage/form/EntryFormVoyage";
import {useCallback, useEffect, useRef, useState} from "react";
import { Alert } from "react-native";
import {steeringPageStyle} from "@/src/constants/steering-page.style";
import {CheckCircle2, Clock7, Compass, NotebookPen} from "@tamagui/lucide-icons";
import {applyTime, parseDate} from "@/src/hooks/cadets/use-date-hook";
import RouteInput, {RouteValue} from "@/src/components/cadets/steering-certificates/voyage/form/RouteInput";
import {colors} from "@/src/constants/style";

interface SteeringEntryFormProps {
    voyageType: VoyageType,
    onSaved?: () => void
}


const EMPTY_ROUTE: RouteValue = { fromCity: '', fromCountry: '', toCity: '', toCountry: '' };
const EMPTY_TIME:  TimeValue  = { date: '', fromHour: '', toHour: '' };


function SteeringEntryForm({voyageType, onSaved}: SteeringEntryFormProps) {

    const { addVoyage } = useVoyageActions();
    const isMounted = useRef(true);
    const [saving, setSaving] = useState(false)
    const [time, setTime] = useState<TimeValue>(EMPTY_TIME)
    const [route, setRoute] = useState<RouteValue>(EMPTY_ROUTE)
    const [remarks, setRemarks] = useState('')
    const [savedOnce, setSavedOnce] = useState(false)


    const resetForm = useCallback(() => {
        setRoute(EMPTY_ROUTE);
        setTime(EMPTY_TIME);
        setRemarks('');
        setSavedOnce(false);
    }, []);

    useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false;
        };
    }, []);

    const handleSave = useCallback(async () => {
        if (!route.fromCity || !route.toCity) {
            Alert.alert('Incomplete', 'Please enter both departure and destination cities.'); return;
        }
        if (!time.date) {
            Alert.alert('Incomplete', 'Please enter a date.'); return;
        }
        const baseDate = parseDate(time.date);
        if (!baseDate) {
            Alert.alert('Invalid date', 'Use DD/MM/YYYY format.'); return;
        }
        if (!time.fromHour || !time.toHour) {
            Alert.alert('Incomplete', 'Please enter the time range.'); return;
        }

        const startTime = applyTime(baseDate, time.fromHour);
        const endTime = applyTime(baseDate, time.toHour);

        if (endTime <= startTime) {
            Alert.alert('Invalid time', '"Till" must be after "From".'); return;
        }

        try {
            setSaving(true);
            await addVoyage({
                voyageType,
                startLocation: route.fromCity,
                startCountry: route.fromCountry,
                endLocation: route.toCity,
                endCountry: route.toCountry,
                startTime,
                endTime,
                remarks,
            });
            if (isMounted.current) {
                setSavedOnce(true);
                onSaved?.();
            }
        } catch (err) {
            Alert.alert('Save failed', String(err));
        } finally {
            if (isMounted.current) {
                setSaving(false);
            }
        }
    }, [route, time, remarks, voyageType, addVoyage, onSaved]);

    return (
        <View style={{ gap: 24, paddingBottom: 10 }}>
            <View style={steeringPageStyle.cardHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={steeringPageStyle.headerAccent} />
                    <Text style={{ fontSize: 20, fontWeight: '800', color: colors.textPrimary }}>
                        Log New Entry
                    </Text>
                </View>

                <View style={[steeringPageStyle.statusChip,
                    savedOnce && { backgroundColor: colors.success + '15', borderColor: colors.success }
                ]}>
                    {savedOnce ? (
                        <CheckCircle2 size={14} color={colors.success} />
                    ) : (
                        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.warning }} />
                    )}
                    <Text style={{
                        fontSize: 11,
                        fontWeight: '700',
                        color: savedOnce ? colors.success : colors.textSecondary
                    }}>
                        {savedOnce ? 'SYNCED' : 'DRAFT'}
                    </Text>
                </View>
            </View>

            <View style={{ gap: 16 }}>
                <View style={steeringPageStyle.sectionTitle}>
                    <Compass size={20} color={colors.primary} />
                    <Text style={steeringPageStyle.sectionTitleText}>
                        Voyage Details
                    </Text>
                </View>
                <RouteInput value={route} onChange={setRoute} />
            </View>
            <View style={steeringPageStyle.divider} />

            <View style={{ gap: 16 }}>
                <View style={steeringPageStyle.sectionTitle}>
                    <Clock7 size={20} color={colors.primary} />
                    <Text style={steeringPageStyle.sectionTitleText}>
                        Steering Period
                    </Text>
                </View>
                <TimeInput value={time} onChange={setTime} />
            </View>
            <View style={steeringPageStyle.divider} />

            <View style={{ gap: 16 }}>
                <View style={steeringPageStyle.sectionTitle}>
                    <NotebookPen size={20} color={colors.primary} />
                    <Text style={steeringPageStyle.sectionTitleText}>
                        Additional Remarks
                    </Text>
                </View>
                <RemarksInput value={remarks} onChangeText={setRemarks} />
            </View>
            <View style={{marginTop: 8 }}>
                <EntryFormVoyage onSave={handleSave}
                                 onAdd={resetForm}
                                 isSaving={saving} canAddNew={savedOnce}
                />
            </View>
        </View>
    );


}

export default SteeringEntryForm;