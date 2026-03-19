import { memo, useMemo } from "react";
import { ScrollView, XStack, Text } from "tamagui";
import { Pressable } from "react-native";
import {colors, competenceColors} from "@/src/constants/style";
import { TaskWithCompetencyAndStatus } from "@/src/models/TaskWithCompetencyAndStatus";

interface CompetenceFilterBarProps {
    tasks: TaskWithCompetencyAndStatus[];
    activeCompetency: string | null;
    onSelect: (competency: string | null) => void;
}

function CompetenceFilterBar({ tasks, activeCompetency, onSelect }: CompetenceFilterBarProps) {
    const competencies = useMemo(() => Array.from(
        new Set(tasks.map(t => t.competency).filter(Boolean) as string[])
    ), [tasks]);

    const getColor = (index: number) =>
        competenceColors[(String(index + 1)) as keyof typeof competenceColors] ?? colors.primary;

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}>
            <XStack gap="$2">
                {/* All button stays primary */}
                <Pressable onPress={() => onSelect(null)}>
                    <XStack
                        backgroundColor={activeCompetency === null ? colors.primary : colors.white}
                        paddingHorizontal="$3" paddingVertical="$1.5"
                        borderRadius="$10" borderWidth={1}
                        borderColor={activeCompetency === null ? colors.primary : colors.border}
                    >
                        <Text fontSize={12} fontWeight="600"
                              color={activeCompetency === null ? colors.white : colors.textSecondary}>
                            All
                        </Text>
                    </XStack>
                </Pressable>

                {competencies.map((c, index) => {
                    const color = getColor(index);
                    const isActive = activeCompetency === c;
                    return (
                        <Pressable key={c} onPress={() => onSelect(c)}>
                            <XStack
                                backgroundColor={isActive ? color : colors.white}
                                paddingHorizontal="$3" paddingVertical="$1.5"
                                borderRadius="$10" borderWidth={1.5}
                                borderColor={color}
                            >
                                <Text fontSize={12} fontWeight="600"
                                      color={isActive ? colors.white : color}>
                                    {c}
                                </Text>
                            </XStack>
                        </Pressable>
                    );
                })}
            </XStack>
        </ScrollView>
    );
}

export default memo(CompetenceFilterBar);
