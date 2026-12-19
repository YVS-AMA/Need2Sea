import {colors, globalStyles} from "@/src/constants/style";
import {
    SizableText,
    YStack,
    XStack, View, Card, Button,
} from "tamagui";
import {useState, useEffect, useCallback, useRef, useMemo} from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from "react-native";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import { Q } from "@nozbe/watermelondb";
import ShipInformation from "@/src/models/ShipInformation";
import { Ruler, LifeBuoy, FireExtinguisher, Weight, Anchor, Compass, Waves } from "@tamagui/lucide-icons";
import LabeledField from "@/src/components/cadets/shipInformation/LabeledField";
import Section from "@/src/components/cadets/shipInformation/Section";
import Journey from "@/src/models/Journey";
import {Ionicons} from "@expo/vector-icons";
import {toast} from "sonner-native";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";



function ShipInformationPage() {
    const database = useDatabase();
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();
    const [shipInfoId, setShipInfoId] = useState<string | null>(null);
    const [activeJourney, setActiveJourney] = useState<Journey | null>(null);
    const shipInfoIdRef = useRef<string | null>(null);

    shipInfoIdRef.current = shipInfoId;

    const [lengthOverall, setLengthOverall] = useState("");
    const [breadth, setBreadth] = useState("");
    const [depth, setDepth] = useState("");
    const [summerDraft, setSummerDraft] = useState("");
    const [summerFreeboard, setSummerFreeboard] = useState("");
    const [grossTonnage, setGrossTonnage] = useState("");
    const [deadweight, setDeadweight] = useState("");
    const [lightDisplacement, setLightDisplacement] = useState("");
    const [freshWaterAllowance, setFreshWaterAllowance] = useState("");
    const [immersionAtLoadDraft, setImmersionAtLoadDraft] = useState("");
    const [trimmingMoment, setTrimmingMoment] = useState("");
    const [grainLiquidCapacity, setGrainLiquidCapacity] = useState("");
    const [syntheticFibreMooringRopes, setSyntheticFibreMooringRopes] = useState("");
    const [wiresMooringRopes, setWiresMooringRopes] = useState("");
    const [towingSpringMooringRopes, setTowingSpringMooringRopes] = useState("");
    const [fireWireMooringRopes, setFireWireMooringRopes] = useState("");
    const [lifeboats, setLifeboats] = useState("");
    const [lifeRafts, setLifeRafts] = useState("");
    const [capacityPerBoat, setCapacityPerBoat] = useState("");
    const [capacityPerLifeRaft, setCapacityPerLifeRaft] = useState("");
    const [lifebuoys, setLifebuoys] = useState("");
    const [survivalSuits, setSurvivalSuits] = useState("");
    const [waterExtinguishersCount, setWaterExtinguishersCount] = useState("");
    const [waterExtinguishersVolume, setWaterExtinguishersVolume] = useState("");
    const [foamExtinguishersCount, setFoamExtinguishersCount] = useState("");
    const [foamExtinguishersVolume, setFoamExtinguishersVolume] = useState("");
    const [dryPowderExtinguishersCount, setDryPowderExtinguishersCount] = useState("");
    const [dryPowderExtinguishersVolume, setDryPowderExtinguishersVolume] = useState("");
    const [co2ExtinguishersCount, setCo2ExtinguishersCount] = useState("");
    const [co2ExtinguishersVolume, setCo2ExtinguishersVolume] = useState("");
    const [fireHosesCount, setFireHosesCount] = useState("");
    const [fireHosesDiameter, setFireHosesDiameter] = useState("");
    const [breathingApparatus, setBreathingApparatus] = useState("");
    const [fireFightersOutfit, setFireFightersOutfit] = useState("");
    const [derricksCranes, setDerricksCranes] = useState("");
    const [winches, setWinches] = useState("");
    const [otherCargoEquipment, setOtherCargoEquipment] = useState("");
    const [ballastTanks, setBallastTanks] = useState("");
    const [cargoTanks, setCargoTanks] = useState("");
    const [cargoPumps, setCargoPumps] = useState("");
    const [pipelines, setPipelines] = useState("");
    const [anchorPort, setAnchorPort] = useState("");
    const [anchorStarboard, setAnchorStarboard] = useState("");
    const [anchorSpare, setAnchorSpare] = useState("");
    const [cableDiameter, setCableDiameter] = useState("");
    const [cableLength, setCableLength] = useState("");
    const [navLog, setNavLog] = useState("");
    const [navEpirbCount, setNavEpirbCount] = useState("");
    const [navMagneticCompassCount, setNavMagneticCompassCount] = useState("");
    const [navMagneticCompassType, setNavMagneticCompassType] = useState("");
    const [navGyroCompassCount, setNavGyroCompassCount] = useState("");
    const [navGyroCompassType, setNavGyroCompassType] = useState("");
    const [navAutopilotType, setNavAutopilotType] = useState("");
    const [navRadarCount, setNavRadarCount] = useState("");
    const [navRadarType, setNavRadarType] = useState("");
    const [navEcdisCount, setNavEcdisCount] = useState("");
    const [navEcdisType, setNavEcdisType] = useState("");
    const [navEchoSounderCount, setNavEchoSounderCount] = useState("");
    const [navEchoSounderType, setNavEchoSounderType] = useState("");
    const [navGpsCount, setNavGpsCount] = useState("");
    const [navGpsType, setNavGpsType] = useState("");
    const [navIntegratedNavSystem, setNavIntegratedNavSystem] = useState("");
    const [navDpSystem, setNavDpSystem] = useState("");
    const [navSatcomCount, setNavSatcomCount] = useState("");
    const [navSatcomType, setNavSatcomType] = useState("");
    const [navGmdssType, setNavGmdssType] = useState("");
    const [navOtherEquipment, setNavOtherEquipment] = useState("");

    const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (!database) return;

        const fetchData = async () => {
            try {
                const activeJourneys = await database
                    .get("journeys")
                    .query(Q.where("is_active", Q.eq(true)))
                    .fetch();

                if (!activeJourneys.length) return;
                const journey = activeJourneys[0];
                setActiveJourney(journey as Journey);

                const shipInfos = await database
                    .get("ship_information")
                    .query(Q.where("journey_id", Q.eq(journey.id)))
                    .fetch();

                if (!shipInfos.length) return;

                if (shipInfos.length > 1) {
                    await database.write(async () => {
                        for (let i = 1; i < shipInfos.length; i++) {
                            await shipInfos[i].destroyPermanently();
                        }
                    });
                }

                const d = shipInfos[0] as ShipInformation;
                setShipInfoId(d.id);
                shipInfoIdRef.current = d.id; // 👈 set the ref immediately on load
                const numToStr = (v: number) => (v === 0 ? "" : String(v));
                setLengthOverall(numToStr(d.lengthOverall));
                setBreadth(numToStr(d.breadth));
                setDepth(numToStr(d.depth));
                setSummerDraft(numToStr(d.summerDraft));
                setSummerFreeboard(numToStr(d.summerFreeboard));
                setGrossTonnage(numToStr(d.grossTonnage));
                setDeadweight(numToStr(d.deadweight));
                setLightDisplacement(numToStr(d.lightDisplacement));
                setFreshWaterAllowance(numToStr(d.freshWaterAllowance));
                setImmersionAtLoadDraft(numToStr(d.immersionAtLoadDraft));
                setTrimmingMoment(numToStr(d.trimmingMoment));
                setGrainLiquidCapacity(numToStr(d.grainLiquidCapacity));
                setSyntheticFibreMooringRopes(numToStr(d.syntheticFibreMooringRopes));
                setWiresMooringRopes(numToStr(d.wiresMooringRopes));
                setTowingSpringMooringRopes(numToStr(d.towingSpringMooringRopes));
                setFireWireMooringRopes(numToStr(d.fireWireMooringRopes));
                setLifeboats(numToStr(d.lifeboats));
                setLifeRafts(numToStr(d.lifeRafts));
                setCapacityPerBoat(numToStr(d.capacityPerBoat));
                setCapacityPerLifeRaft(numToStr(d.capacityPerLifeRaft));
                setLifebuoys(numToStr(d.lifebuoys));
                setSurvivalSuits(numToStr(d.survivalSuits));
                setWaterExtinguishersCount(numToStr(d.waterExtinguishersCount));
                setWaterExtinguishersVolume(numToStr(d.waterExtinguishersVolume));
                setFoamExtinguishersCount(numToStr(d.foamExtinguishersCount));
                setFoamExtinguishersVolume(numToStr(d.foamExtinguishersVolume));
                setDryPowderExtinguishersCount(numToStr(d.dryPowderExtinguishersCount));
                setDryPowderExtinguishersVolume(numToStr(d.dryPowderExtinguishersVolume));
                setCo2ExtinguishersCount(numToStr(d.co2ExtinguishersCount));
                setCo2ExtinguishersVolume(numToStr(d.co2ExtinguishersVolume));
                setFireHosesCount(numToStr(d.fireHosesCount));
                setFireHosesDiameter(numToStr(d.fireHosesDiameter));
                setBreathingApparatus(numToStr(d.breathingApparatus));
                setFireFightersOutfit(numToStr(d.fireFightersOutfit));
                setDerricksCranes(numToStr(d.derricksCranes));
                setBallastTanks(numToStr(d.ballastTanks));
                setCargoTanks(numToStr(d.cargoTanks));
                setCargoPumps(numToStr(d.cargoPumps));
                setAnchorPort(numToStr(d.anchorPort));
                setAnchorStarboard(numToStr(d.anchorStarboard));
                setAnchorSpare(numToStr(d.anchorSpare));
                setCableDiameter(numToStr(d.cableDiameter));
                setCableLength(numToStr(d.cableLength));
                setNavEpirbCount(numToStr(d.navEpirbCount));
                setNavMagneticCompassCount(numToStr(d.navMagneticCompassCount));
                setNavGyroCompassCount(numToStr(d.navGyroCompassCount));
                setNavRadarCount(numToStr(d.navRadarCount));
                setNavEcdisCount(numToStr(d.navEcdisCount));
                setNavEchoSounderCount(numToStr(d.navEchoSounderCount));
                setNavGpsCount(numToStr(d.navGpsCount));
                setNavSatcomCount(numToStr(d.navSatcomCount));
                setWinches(d.winches ?? "");
                setOtherCargoEquipment(d.otherCargoEquipment ?? "");
                setPipelines(d.pipelines ?? "");
                setNavLog(d.navLog ?? "");
                setNavMagneticCompassType(d.navMagneticCompassType ?? "");
                setNavGyroCompassType(d.navGyroCompassType ?? "");
                setNavAutopilotType(d.navAutopilotType ?? "");
                setNavRadarType(d.navRadarType ?? "");
                setNavEcdisType(d.navEcdisType ?? "");
                setNavEchoSounderType(d.navEchoSounderType ?? "");
                setNavGpsType(d.navGpsType ?? "");
                setNavIntegratedNavSystem(d.navIntegratedNavSystem ?? "");
                setNavDpSystem(d.navDpSystem ?? "");
                setNavSatcomType(d.navSatcomType ?? "");
                setNavGmdssType(d.navGmdssType ?? "");
                setNavOtherEquipment(d.navOtherEquipment ?? "");
            } catch (e) {
                console.error("Error fetching ship information:", e);
                toast.error("Error fetching ship information");
            }
        };

        fetchData();
    }, [database]);

    const toNum = (v: string) => v === "" ? 0 : parseFloat(v);

    const autoSave = useCallback((fields: Record<string, string>) => {
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(async () => {
            try {
                const currentId = shipInfoIdRef.current; // 👈 always fresh
                const applyFields = (r: ShipInformation) => {
                    r.lengthOverall = toNum(fields.lengthOverall);
                    r.breadth = toNum(fields.breadth);
                    r.depth = toNum(fields.depth);
                    r.summerDraft = toNum(fields.summerDraft);
                    r.summerFreeboard = toNum(fields.summerFreeboard);
                    r.grossTonnage = toNum(fields.grossTonnage);
                    r.deadweight = toNum(fields.deadweight);
                    r.lightDisplacement = toNum(fields.lightDisplacement);
                    r.freshWaterAllowance = toNum(fields.freshWaterAllowance);
                    r.immersionAtLoadDraft = toNum(fields.immersionAtLoadDraft);
                    r.trimmingMoment = toNum(fields.trimmingMoment);
                    r.grainLiquidCapacity = toNum(fields.grainLiquidCapacity);
                    r.syntheticFibreMooringRopes = toNum(fields.syntheticFibreMooringRopes);
                    r.wiresMooringRopes = toNum(fields.wiresMooringRopes);
                    r.towingSpringMooringRopes = toNum(fields.towingSpringMooringRopes);
                    r.fireWireMooringRopes = toNum(fields.fireWireMooringRopes);
                    r.lifeboats = toNum(fields.lifeboats);
                    r.lifeRafts = toNum(fields.lifeRafts);
                    r.capacityPerBoat = toNum(fields.capacityPerBoat);
                    r.capacityPerLifeRaft = toNum(fields.capacityPerLifeRaft);
                    r.lifebuoys = toNum(fields.lifebuoys);
                    r.survivalSuits = toNum(fields.survivalSuits);
                    r.waterExtinguishersCount = toNum(fields.waterExtinguishersCount);
                    r.waterExtinguishersVolume = toNum(fields.waterExtinguishersVolume);
                    r.foamExtinguishersCount = toNum(fields.foamExtinguishersCount);
                    r.foamExtinguishersVolume = toNum(fields.foamExtinguishersVolume);
                    r.dryPowderExtinguishersCount = toNum(fields.dryPowderExtinguishersCount);
                    r.dryPowderExtinguishersVolume = toNum(fields.dryPowderExtinguishersVolume);
                    r.co2ExtinguishersCount = toNum(fields.co2ExtinguishersCount);
                    r.co2ExtinguishersVolume = toNum(fields.co2ExtinguishersVolume);
                    r.fireHosesCount = toNum(fields.fireHosesCount);
                    r.fireHosesDiameter = toNum(fields.fireHosesDiameter);
                    r.breathingApparatus = toNum(fields.breathingApparatus);
                    r.fireFightersOutfit = toNum(fields.fireFightersOutfit);
                    r.derricksCranes = toNum(fields.derricksCranes);
                    r.winches = fields.winches;
                    r.otherCargoEquipment = fields.otherCargoEquipment;
                    r.ballastTanks = toNum(fields.ballastTanks);
                    r.cargoTanks = toNum(fields.cargoTanks);
                    r.cargoPumps = toNum(fields.cargoPumps);
                    r.pipelines = fields.pipelines;
                    r.anchorPort = toNum(fields.anchorPort);
                    r.anchorStarboard = toNum(fields.anchorStarboard);
                    r.anchorSpare = toNum(fields.anchorSpare);
                    r.cableDiameter = toNum(fields.cableDiameter);
                    r.cableLength = toNum(fields.cableLength);
                    r.navLog = fields.navLog;
                    r.navEpirbCount = toNum(fields.navEpirbCount);
                    r.navMagneticCompassCount = toNum(fields.navMagneticCompassCount);
                    r.navMagneticCompassType = fields.navMagneticCompassType;
                    r.navGyroCompassCount = toNum(fields.navGyroCompassCount);
                    r.navGyroCompassType = fields.navGyroCompassType;
                    r.navAutopilotType = fields.navAutopilotType;
                    r.navRadarCount = toNum(fields.navRadarCount);
                    r.navRadarType = fields.navRadarType;
                    r.navEcdisCount = toNum(fields.navEcdisCount);
                    r.navEcdisType = fields.navEcdisType;
                    r.navEchoSounderCount = toNum(fields.navEchoSounderCount);
                    r.navEchoSounderType = fields.navEchoSounderType;
                    r.navGpsCount = toNum(fields.navGpsCount);
                    r.navGpsType = fields.navGpsType;
                    r.navIntegratedNavSystem = fields.navIntegratedNavSystem;
                    r.navDpSystem = fields.navDpSystem;
                    r.navSatcomCount = toNum(fields.navSatcomCount);
                    r.navSatcomType = fields.navSatcomType;
                    r.navGmdssType = fields.navGmdssType;
                    r.navOtherEquipment = fields.navOtherEquipment;
                };

                await database.write(async () => {
                    if (currentId) {
                        const record = await database
                            .get<ShipInformation>("ship_information")
                            .find(currentId);
                        await record.update(applyFields);
                    } else {
                        const activeJourneys = await database
                            .get("journeys")
                            .query(Q.where("is_active", Q.eq(true)))
                            .fetch();
                        if (!activeJourneys.length) return;
                        const journey = activeJourneys[0];
                        const created = await database
                            .get<ShipInformation>("ship_information")
                            .create((r) => {
                                r.journeyId = journey.id;
                                applyFields(r);
                            });
                        setShipInfoId(created.id);
                        shipInfoIdRef.current = created.id;
                    }
                });
            } catch (e) {
                console.error("Auto-save failed:", e, JSON.stringify(e));
                toast.error("Auto-save failed");
            }
        }, 800);
    }, [database]);

    const fieldsRef = useRef<Record<string, string>>({});

    fieldsRef.current = {
        lengthOverall, breadth, depth, summerDraft, summerFreeboard,
        grossTonnage, deadweight, lightDisplacement, freshWaterAllowance,
        immersionAtLoadDraft, trimmingMoment, grainLiquidCapacity,
        syntheticFibreMooringRopes, wiresMooringRopes, towingSpringMooringRopes,
        fireWireMooringRopes, lifeboats, lifeRafts, capacityPerBoat,
        capacityPerLifeRaft, lifebuoys, survivalSuits,
        waterExtinguishersCount, waterExtinguishersVolume,
        foamExtinguishersCount, foamExtinguishersVolume,
        dryPowderExtinguishersCount, dryPowderExtinguishersVolume,
        co2ExtinguishersCount, co2ExtinguishersVolume,
        fireHosesCount, fireHosesDiameter,
        breathingApparatus, fireFightersOutfit,
        derricksCranes, winches, otherCargoEquipment, ballastTanks, cargoTanks,
        cargoPumps, pipelines,
        anchorPort, anchorStarboard, anchorSpare, cableDiameter, cableLength,
        navLog, navEpirbCount, navMagneticCompassCount, navMagneticCompassType,
        navGyroCompassCount, navGyroCompassType, navAutopilotType,
        navRadarCount, navRadarType, navEcdisCount, navEcdisType,
        navEchoSounderCount, navEchoSounderType, navGpsCount, navGpsType,
        navIntegratedNavSystem, navDpSystem, navSatcomCount, navSatcomType,
        navGmdssType, navOtherEquipment,
    };

    const handleChange = (setter: (v: string) => void, key: string) => (value: string) => {
        setter(value);
        autoSave({ ...fieldsRef.current, [key]: value }); // 👈 always fresh values
    };

    const isSectionComplete = (fields: (string | number)[]) =>
        fields.every((f) => f !== null && f !== undefined && String(f).trim() !== "");

    const dimensionsFields = [lengthOverall, breadth, depth, summerDraft, summerFreeboard, grossTonnage, deadweight, lightDisplacement, freshWaterAllowance, immersionAtLoadDraft, trimmingMoment, grainLiquidCapacity];
    const lifesavingFields = [lifeboats, lifeRafts, capacityPerBoat, capacityPerLifeRaft, lifebuoys, survivalSuits];
    const fireFightingFields = [waterExtinguishersCount, waterExtinguishersVolume, foamExtinguishersCount, foamExtinguishersVolume, dryPowderExtinguishersCount, dryPowderExtinguishersVolume, co2ExtinguishersCount, co2ExtinguishersVolume, fireHosesCount, fireHosesDiameter, breathingApparatus, fireFightersOutfit,];
    const cargoHandlingFields = [derricksCranes, winches, otherCargoEquipment, ballastTanks, cargoTanks, cargoPumps, pipelines];
    const anchorsFields = [anchorPort, anchorStarboard, anchorSpare, cableDiameter, cableLength];
    const navigationalFields = [
        navLog, navEpirbCount, navMagneticCompassCount, navMagneticCompassType,
        navGyroCompassCount, navGyroCompassType, navAutopilotType,
        navRadarCount, navRadarType, navEcdisCount, navEcdisType,
        navEchoSounderCount, navEchoSounderType, navGpsCount, navGpsType,
    ]; // Optional fields (integrated nav, DP, SATCOM, GMDSS) excluded from completion check

    const isFormComplete = useMemo(() => {
        return isSectionComplete(dimensionsFields) &&
            isSectionComplete(lifesavingFields) &&
            isSectionComplete(fireFightingFields) &&
            isSectionComplete(cargoHandlingFields) &&
            isSectionComplete(anchorsFields) &&
            isSectionComplete(navigationalFields);
    }, [dimensionsFields, lifesavingFields, fireFightingFields, cargoHandlingFields, anchorsFields, navigationalFields]);

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: colors.background }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView contentContainerStyle={{ paddingVertical: 48 }}>
                <YStack padding="$4" gap="$4">
                    <YStack gap="$1">
                        <XStack alignItems="center" justifyContent="space-between">
                        <Button>
                            <Ionicons
                                name="arrow-back"
                                size={24}
                                color={colors.primary}
                                onPress={() => navigation.navigate("Home")}
                            />

                        </Button>

                        <SizableText size="$9" fontWeight="bold" color={colors.primary}>
                            Ship Information
                        </SizableText>
                        </XStack>

                        <Card borderRadius="$6" backgroundColor={colors.white} overflow="hidden">
                            <YStack
                                backgroundColor={colors.primary}
                                paddingHorizontal="$4"
                                paddingVertical="$3"
                            >
                                <SizableText size="$7" fontWeight="800" color={colors.white}>
                                    {activeJourney?.shipName}
                                </SizableText>
                                {isFormComplete && (
                                    <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                                )}
                            </YStack>
                            <XStack paddingHorizontal="$4" paddingVertical="$3" gap="$4">
                                <YStack gap="$0.5">
                                    <SizableText size="$2" fontWeight="700" color={colors.secondary} letterSpacing={0.5}>
                                        IMO NUMBER
                                    </SizableText>
                                    <SizableText size="$4" fontWeight="600" color={colors.textPrimary}>
                                        {activeJourney?.imoNumber}
                                    </SizableText>
                                </YStack>
                                <YStack width={1} backgroundColor={colors.border} />
                                <YStack gap="$0.5">
                                    <SizableText size="$2" fontWeight="700" color={colors.secondary} letterSpacing={0.5}>
                                        CALL SIGN
                                    </SizableText>
                                    <SizableText size="$4" fontWeight="600" color={colors.textPrimary}>
                                        {activeJourney?.shipCallsign}
                                    </SizableText>
                                </YStack>
                            </XStack>
                        </Card>

                        <SizableText size="$3" paddingTop={"$1"} paddingStart={"$2"} color={colors.secondary}>
                            Changes are saved automatically
                        </SizableText>
                    </YStack>

                    {/* Dimensions */}
                    <Section
                        title="Dimensions & Capacities"
                        icon={<Ruler size={18} color={colors.primary} />}
                        isComplete={isSectionComplete(dimensionsFields)}
                        defaultExpanded
                    >
                        <LabeledField label="Length Overall" value={lengthOverall} onChangeText={handleChange(setLengthOverall, "lengthOverall")} unit="m" numeric />
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Breadth" value={breadth} onChangeText={handleChange(setBreadth, "breadth")} unit="m" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Depth" value={depth} onChangeText={handleChange(setDepth, "depth")} unit="m" numeric />
                            </YStack>
                        </XStack>
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Summer Draft" value={summerDraft} onChangeText={handleChange(setSummerDraft, "summerDraft")} unit="m" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Summer Freeboard" value={summerFreeboard} onChangeText={handleChange(setSummerFreeboard, "summerFreeboard")} unit="m" numeric />
                            </YStack>
                        </XStack>
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Gross Tonnage" value={grossTonnage} onChangeText={handleChange(setGrossTonnage, "grossTonnage")} unit="tonnes" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Deadweight" value={deadweight} onChangeText={handleChange(setDeadweight, "deadweight")} unit="tonnes" numeric />
                            </YStack>
                        </XStack>
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Light Displacement" value={lightDisplacement} onChangeText={handleChange(setLightDisplacement, "lightDisplacement")} unit="tonnes" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Fresh Water Allowance" value={freshWaterAllowance} onChangeText={handleChange(setFreshWaterAllowance, "freshWaterAllowance")} unit="mm" numeric />
                            </YStack>
                        </XStack>
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Immersion" subtitle="at Load Draught" value={immersionAtLoadDraft} onChangeText={handleChange(setImmersionAtLoadDraft, "immersionAtLoadDraft")} unit="TPC" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Trimming Moment" value={trimmingMoment} onChangeText={handleChange(setTrimmingMoment, "trimmingMoment")} unit="MCTC" numeric />
                            </YStack>
                        </XStack>
                        <LabeledField label="Grain/Liquid Capacity" value={grainLiquidCapacity} onChangeText={handleChange(setGrainLiquidCapacity, "grainLiquidCapacity")} unit="m³" numeric />
                    </Section>

                    {/* Mooring */}
                    <Section
                        title="Mooring Ropes"
                        icon={<Waves size={18} color={colors.primary} />}
                        isComplete={isSectionComplete([syntheticFibreMooringRopes, wiresMooringRopes, towingSpringMooringRopes, fireWireMooringRopes])}
                    >
                        <LabeledField label="Synthetic Fibre" value={syntheticFibreMooringRopes} onChangeText={handleChange(setSyntheticFibreMooringRopes, "syntheticFibreMooringRopes")} unit="mm" numeric/>
                        <LabeledField label="Wires" value={wiresMooringRopes} onChangeText={handleChange(setWiresMooringRopes, "wiresMooringRopes")} unit="mm" numeric />
                        <LabeledField label="Towing Spring" value={towingSpringMooringRopes} onChangeText={handleChange(setTowingSpringMooringRopes, "towingSpringMooringRopes")} unit="mm" numeric />
                        <LabeledField label="Fire Wire" value={fireWireMooringRopes} onChangeText={handleChange(setFireWireMooringRopes, "fireWireMooringRopes")} unit="mm" numeric />
                    </Section>

                    {/* Lifesaving */}
                    <Section
                        title="Lifesaving Equipment"
                        icon={<LifeBuoy size={18} color={colors.primary} />}
                        isComplete={isSectionComplete(lifesavingFields)}
                    >
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Lifeboats" value={lifeboats} onChangeText={handleChange(setLifeboats, "lifeboats")} unit="units" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Capacity / Boat" value={capacityPerBoat} onChangeText={handleChange(setCapacityPerBoat, "capacityPerBoat")} unit="pers." numeric />
                            </YStack>
                        </XStack>
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Life Rafts" value={lifeRafts} onChangeText={handleChange(setLifeRafts, "lifeRafts")} unit="units" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Capacity / Raft" value={capacityPerLifeRaft} onChangeText={handleChange(setCapacityPerLifeRaft, "capacityPerLifeRaft")} unit="pers." numeric />
                            </YStack>
                        </XStack>
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Lifebuoys" value={lifebuoys} onChangeText={handleChange(setLifebuoys, "lifebuoys")} unit="units" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Survival Suits" value={survivalSuits} onChangeText={handleChange(setSurvivalSuits, "survivalSuits")} unit="units" numeric />
                            </YStack>
                        </XStack>
                    </Section>

                    {/* Fire Fighting */}
                    <Section
                        title="Fire Fighting Equipment"
                        icon={<FireExtinguisher size={18} color={colors.primary} />}
                        isComplete={isSectionComplete(fireFightingFields)}
                    >
                        {/* Extinguishers */}
                        <SizableText size="$2" fontWeight="bold" color={colors.secondary} letterSpacing={0.5}>
                            FIRE EXTINGUISHERS
                        </SizableText>

                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Water — units" value={waterExtinguishersCount} onChangeText={handleChange(setWaterExtinguishersCount, "waterExtinguishersCount")} unit="pcs" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Water — capacity" value={waterExtinguishersVolume} onChangeText={handleChange(setWaterExtinguishersVolume, "waterExtinguishersVolume")} unit="L" numeric />
                            </YStack>
                        </XStack>

                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Foam — units" value={foamExtinguishersCount} onChangeText={handleChange(setFoamExtinguishersCount, "foamExtinguishersCount")} unit="pcs" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Foam — capacity" value={foamExtinguishersVolume} onChangeText={handleChange(setFoamExtinguishersVolume, "foamExtinguishersVolume")} unit="L" numeric />
                            </YStack>
                        </XStack>

                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Dry Powder — units" value={dryPowderExtinguishersCount} onChangeText={handleChange(setDryPowderExtinguishersCount, "dryPowderExtinguishersCount")} unit="pcs" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Dry Powder — capacity" value={dryPowderExtinguishersVolume} onChangeText={handleChange(setDryPowderExtinguishersVolume, "dryPowderExtinguishersVolume")} unit="kg" numeric />
                            </YStack>
                        </XStack>

                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="CO₂ — units" value={co2ExtinguishersCount} onChangeText={handleChange(setCo2ExtinguishersCount, "co2ExtinguishersCount")} unit="pcs" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="CO₂ — capacity" value={co2ExtinguishersVolume} onChangeText={handleChange(setCo2ExtinguishersVolume, "co2ExtinguishersVolume")} unit="kg" numeric />
                            </YStack>
                        </XStack>

                        <View style={globalStyles.divider} />

                        {/* Hoses, BA, Outfit */}
                        <SizableText size="$2" fontWeight="bold" color={colors.secondary} letterSpacing={0.5}>
                            FIRE HOSES & PERSONAL EQUIPMENT
                        </SizableText>

                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Fire Hoses — units" value={fireHosesCount} onChangeText={handleChange(setFireHosesCount, "fireHosesCount")} unit="pcs" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Fire Hoses — diameter" value={fireHosesDiameter} onChangeText={handleChange(setFireHosesDiameter, "fireHosesDiameter")} unit="mm" numeric />
                            </YStack>
                        </XStack>

                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Breathing Apparatus" value={breathingApparatus} onChangeText={handleChange(setBreathingApparatus, "breathingApparatus")} unit="units" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Fire Fighter's Outfits" value={fireFightersOutfit} onChangeText={handleChange(setFireFightersOutfit, "fireFightersOutfit")} unit="units" numeric />
                            </YStack>
                        </XStack>
                    </Section>

                    {/* Cargo Handling */}
                    <Section
                        title="Cargo Handling Gear"
                        icon={<Weight size={18} color={colors.primary} />}
                        isComplete={isSectionComplete(cargoHandlingFields)}
                    >
                        <LabeledField
                            label="Derricks / Cranes"
                            subtitle="Number of units and SWL per unit"
                            value={derricksCranes}
                            onChangeText={handleChange(setDerricksCranes, "derricksCranes")}
                            placeholder="e.g. 2x derricks, SWL 10t each"
                            multiline
                        />
                        <LabeledField
                            label="Winches"
                            value={winches}
                            onChangeText={handleChange(setWinches, "winches")}
                            placeholder="Types and quantity"
                            multiline
                        />
                        <LabeledField
                            label="Other Cargo Equipment"
                            value={otherCargoEquipment}
                            onChangeText={handleChange(setOtherCargoEquipment, "otherCargoEquipment")}
                            placeholder="Cargo equipment not mentioned in other fields"
                            multiline
                        />
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Ballast Tanks" value={ballastTanks} onChangeText={handleChange(setBallastTanks, "ballastTanks")} unit="units" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Cargo Tanks" value={cargoTanks} onChangeText={handleChange(setCargoTanks, "cargoTanks")} unit="units" numeric />
                            </YStack>
                        </XStack>
                        <YStack flex={1}>
                            <LabeledField label="Cargo Pumps" value={cargoPumps} onChangeText={handleChange(setCargoPumps, "cargoPumps")} unit="units" numeric />
                        </YStack>
                        <LabeledField
                            label="Pipelines"
                            subtitle="Sizes, types, ratings, and throughput"
                            value={pipelines}
                            onChangeText={handleChange(setPipelines, "pipelines")}
                            placeholder=
                                "e.g. 2x cargo lines 300mm, rated 10 bar, 500 m³/h; 1x ballast line 200mm, rated 8 bar, 300 m³/h"
                            multiline
                        />
                    </Section>

                    {/* Anchors */}
                    <Section
                        title="Anchors"
                        icon={<Anchor size={18} color={colors.primary} />}
                        isComplete={isSectionComplete(anchorsFields)}
                    >
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Port Anchor" value={anchorPort} onChangeText={handleChange(setAnchorPort, "anchorPort")} unit="tonnes" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Starboard Anchor" value={anchorStarboard} onChangeText={handleChange(setAnchorStarboard, "anchorStarboard")} unit="tonnes" numeric />
                            </YStack>
                        </XStack>
                        <LabeledField label="Spare Anchor" value={anchorSpare} onChangeText={handleChange(setAnchorSpare, "anchorSpare")} unit="tonnes" numeric />
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Cable Diameter" value={cableDiameter} onChangeText={handleChange(setCableDiameter, "cableDiameter")} unit="mm" numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Cable Length" value={cableLength} onChangeText={handleChange(setCableLength, "cableLength")} unit="shackles" numeric />
                            </YStack>
                        </XStack>
                    </Section>

                    {/* Navigational */}
                    <Section
                        title="Navigational & Communications"
                        icon={<Compass size={18} color={colors.primary} />}
                        isComplete={isSectionComplete(navigationalFields)}
                    >
                        <SizableText size="$2" fontWeight="bold" color={colors.secondary} letterSpacing={0.5}>
                            STANDARD EQUIPMENT
                        </SizableText>

                        <LabeledField label="Log" subtitle="Make & type" value={navLog} onChangeText={handleChange(setNavLog, "navLog")} placeholder="e.g. Furuno DS-80" />
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="EPIRB" unit="units" value={navEpirbCount} onChangeText={handleChange(setNavEpirbCount, "navEpirbCount")} numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Magnetic Compass" unit="units" value={navMagneticCompassCount} onChangeText={handleChange(setNavMagneticCompassCount, "navMagneticCompassCount")} numeric />
                            </YStack>
                        </XStack>
                        <LabeledField label="Magnetic Compass Type" value={navMagneticCompassType} onChangeText={handleChange(setNavMagneticCompassType, "navMagneticCompassType")} placeholder="e.g. Cassens & Plath" />
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Gyro Compass" unit="units" value={navGyroCompassCount} onChangeText={handleChange(setNavGyroCompassCount, "navGyroCompassCount")} numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Gyro Compass Type" value={navGyroCompassType} onChangeText={handleChange(setNavGyroCompassType, "navGyroCompassType")} placeholder="e.g. Sperry Marine" />
                            </YStack>
                        </XStack>
                        <LabeledField label="Autopilot Type" value={navAutopilotType} onChangeText={handleChange(setNavAutopilotType, "navAutopilotType")} placeholder="e.g. Kongsberg AP2000" />
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Radar" unit="units" value={navRadarCount} onChangeText={handleChange(setNavRadarCount, "navRadarCount")} numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Radar Type" value={navRadarType} onChangeText={handleChange(setNavRadarType, "navRadarType")} placeholder="e.g. Furuno FAR-2228" />
                            </YStack>
                        </XStack>
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="ECDIS" unit="units" value={navEcdisCount} onChangeText={handleChange(setNavEcdisCount, "navEcdisCount")} numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="ECDIS Type" value={navEcdisType} onChangeText={handleChange(setNavEcdisType, "navEcdisType")} placeholder="e.g. JRC JAN-901B" />
                            </YStack>
                        </XStack>
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="Echo Sounder" unit="units" value={navEchoSounderCount} onChangeText={handleChange(setNavEchoSounderCount, "navEchoSounderCount")} numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="Echo Sounder Type" value={navEchoSounderType} onChangeText={handleChange(setNavEchoSounderType, "navEchoSounderType")} placeholder="e.g. Furuno FE-700" />
                            </YStack>
                        </XStack>
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="GPS" unit="units" value={navGpsCount} onChangeText={handleChange(setNavGpsCount, "navGpsCount")} numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="GPS Type" value={navGpsType} onChangeText={handleChange(setNavGpsType, "navGpsType")} placeholder="e.g. Furuno GP-170" />
                            </YStack>
                        </XStack>

                        <View style={globalStyles.divider} />

                        <SizableText size="$2" fontWeight="bold" color={colors.secondary} letterSpacing={0.5}>
                            IF APPLICABLE
                        </SizableText>

                        <LabeledField label="Integrated Navigation System" value={navIntegratedNavSystem} onChangeText={handleChange(setNavIntegratedNavSystem, "navIntegratedNavSystem")} placeholder="e.g. Kongsberg K-Bridge" />
                        <LabeledField label="DP System" value={navDpSystem} onChangeText={handleChange(setNavDpSystem, "navDpSystem")} placeholder="e.g. Kongsberg K-Pos DP2" />
                        <XStack gap="$3">
                            <YStack flex={1}>
                                <LabeledField label="SATCOM" unit="units" value={navSatcomCount} onChangeText={handleChange(setNavSatcomCount, "navSatcomCount")} numeric />
                            </YStack>
                            <YStack flex={1}>
                                <LabeledField label="SATCOM Type" value={navSatcomType} onChangeText={handleChange(setNavSatcomType, "navSatcomType")} placeholder="e.g. Inmarsat Fleet 77" />
                            </YStack>
                        </XStack>
                        <LabeledField label="GMDSS Type" value={navGmdssType} onChangeText={handleChange(setNavGmdssType, "navGmdssType")} placeholder="e.g. Area A1+A2+A3" />

                        <View style={globalStyles.divider} />

                        <LabeledField
                            label="Other Equipment"
                            subtitle="Any additional navigational or communications equipment fitted on the ship"
                            value={navOtherEquipment}
                            onChangeText={handleChange(setNavOtherEquipment, "navOtherEquipment")}
                            placeholder="List here other navigational and communications equipment fitted on the ship"
                            multiline
                        />
                    </Section>
                </YStack>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

export default ShipInformationPage;