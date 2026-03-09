import {VoyageType} from "@/src/models/voyages/VoyageType";
import {useVoyageActions} from "@/src/hooks/cadets/useVoyage";
import {View, Text} from "tamagui";
import TimeInput, { TimeValue } from "./TimeInput";
import RemarksInput from "@/src/components/cadets/steering-certificates/voyage/form/RemarksInput";
import EntryFormVoyage from "@/src/components/cadets/steering-certificates/voyage/form/EntryFormVoyage";
import {useCallback, useState} from "react";
import { Alert } from "react-native";
import {steeringPageStyle} from "@/src/constants/steering-page.style";
import {Clock7, Compass, NotebookPen} from "@tamagui/lucide-icons";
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

    const {addVoyage} = useVoyageActions();
    const [saving, setSaving] = useState(false);
    const [time, setTime] = useState<TimeValue>(EMPTY_TIME)
    const [route, setRoute] = useState<RouteValue>(EMPTY_ROUTE)
    const [remarks,  setRemarks]  = useState('')
    const [savedOnce, setSavedOnce] = useState(false)

    // const isDirty = !!(route.fromCity || route.toCity || time.date || time.fromHour || time.toHour);

    const resetForm = useCallback(() => {
        setRoute(EMPTY_ROUTE);
        setTime(EMPTY_TIME);
        setRemarks('');
        setSavedOnce(false);
    }, []);

    const handleSave = useCallback(async () => {
        if (!route.fromCity || !route.toCity) {
            Alert.alert('Incomplete', 'Please enter both departure and destination cities.'); return;
        }
        if (!time.date) {
            Alert.alert('Incomplete', 'Please enter a date (DD/MM/YYYY).'); return;
        }
        const baseDate = parseDate(time.date);
        if (!baseDate) {
            Alert.alert('Invalid date', 'Use DD/MM/YYYY format, e.g. 05/03/2026.'); return;
        }
        if (!time.fromHour || !time.toHour) {
            Alert.alert('Incomplete', 'Please enter the steering time range.'); return;
        }
        const startTime = applyTime(baseDate, time.fromHour);
        const endTime   = applyTime(baseDate, time.toHour);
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
            setSavedOnce(true);
            onSaved?.();
        } catch (err) {
            Alert.alert('Save failed', String(err));
        } finally {
            setSaving(false);
        }
    }, [route, time, remarks, voyageType, addVoyage, onSaved]);

    const handleAddNew = useCallback(() => resetForm(), [resetForm]);



    return (
        <View style={steeringPageStyle.card}>
            <View style={steeringPageStyle.cardHeader}>
                <View style={steeringPageStyle.headerAccent} />
                <Text style={{flex: 1}}>
                    New Entry
                </Text>
                <View style={[steeringPageStyle.statusChip, savedOnce && steeringPageStyle.statusChipSaved]}>
                    <View style={[{width: 6, height: 6, borderRadius: 3, backgroundColor: colors.textSecondary},
                        savedOnce && {backgroundColor: colors.success}]} />
                    <Text style={[{fontSize: 11, fontWeight: '600', color: colors.textMuted},
                        savedOnce && {color: colors.success}]}>
                        {savedOnce ? 'Saved' : 'New'}
                    </Text>
                </View>
            </View>

            <View style={{gap: 1}}>
                <Text style={steeringPageStyle.sectionTitle}>
                    <Compass />
                    Route
                </Text>
                <RouteInput value={route} onChange={setRoute} />
            </View>

            <View style={steeringPageStyle.divider} />

            <View style={{gap: 1}}>
                <Text style={steeringPageStyle.sectionTitle}>
                    <Clock7 />
                    Date &amp; Time
                </Text>
                <TimeInput value={time} onChange={setTime} />
            </View>

            <View style={steeringPageStyle.divider} />

            <View style={{gap: 1}}>
                <Text style={steeringPageStyle.sectionTitle}>
                    <NotebookPen />
                    Remarks
                </Text>
                <RemarksInput value={remarks} onChangeText={setRemarks} />
            </View>

            <EntryFormVoyage onSave={handleSave} onAdd={handleAddNew} isSaving={saving} canAddNew={savedOnce}/>
        </View>
    );


}

export default SteeringEntryForm;