import {Button, Card, Progress, Text, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";
import {CheckCircle2, Ship} from "@tamagui/lucide-icons";

interface GeneralProgressProps {
    completedTasks: number;
    totalTasks: number;
    onPress: () => void;
}

function GeneralProgressCard({completedTasks, totalTasks, onPress}: GeneralProgressProps) {
    const percentage = (completedTasks / totalTasks) * 100;

    return (
        <Card border="1px solid" padding="$5"
              borderRadius={20} backgroundColor={colors.white}
              onPress={onPress} pressStyle={{ scale: 0.98 }}
        >
            <YStack gap="$4">
                <XStack justifyContent="space-between" alignItems="center">
                    <YStack gap="$1">
                        <Text color={colors.textSecondary} fontSize={12} fontWeight="700" letterSpacing={1}>
                            OVERALL PROGRESS
                        </Text>
                        <Text color={colors.textPrimary} fontSize={22} fontWeight="800">
                            Steering Tasks
                        </Text>
                    </YStack>
                    <YStack backgroundColor={colors.background} p="$3" borderRadius={50}>
                        <Ship color={colors.primary} size={28} />
                    </YStack>
                </XStack>

                <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="flex-end">
                        <Text color={colors.primary} fontWeight="800" fontSize={24}>
                            {Math.round(percentage)}%
                        </Text>
                        <Text color={colors.textMuted} fontSize={14} marginBottom={4}>
                            {completedTasks} of {totalTasks} competencies
                        </Text>
                    </XStack>
                    <Progress value={percentage} height={10} backgroundColor={colors.background}>
                        <Progress.Indicator backgroundColor={colors.primary} />
                    </Progress>
                </YStack>


                <XStack flexWrap="wrap" gap="$2">
                    {/*TO DO: add the tags from the tasks when they are fully added*/}
                    {['Wheel Handover', 'Rudder Angle', 'OOW Comms'].map((tag) => (
                        <XStack key={tag} backgroundColor="rgba(9, 99, 126, 0.08)"
                                px="$2" py="$1" borderRadius={6} alignItems="center" gap="$1"
                        >
                            <CheckCircle2 size={12} color={colors.primary} />
                            <Text fontSize={11} color={colors.primary} fontWeight="600">{tag}</Text>
                        </XStack>
                    ))}
                    {/*<Text color={colors.textMuted} fontSize={11} alignSelf="center">+1 more</Text>*/}
                </XStack>
                <Button onPress={onPress} backgroundColor={colors.primary} borderRadius={12}>
                    <Button.Text color={colors.white} fontWeight="$5">
                        View All Tasks
                    </Button.Text>
                </Button>
            </YStack>
        </Card>
    )

}

export default GeneralProgressCard;