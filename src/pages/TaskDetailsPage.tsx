import {useEffect, useState} from "react";
import {Button, ScrollView, Separator, Sheet, SizableText, Text, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";
import {CheckCircle, ChevronLeft, QrCode, Star, Tag, X} from "@tamagui/lucide-icons";
import {RouteProp, useNavigation, useRoute} from "@react-navigation/native";
import {toast} from "sonner-native";
import QRCode from "react-native-qrcode-svg";
import {database} from "@/src/databaseConfig/index.native";
import getStatusConfig from "@/src/utils/tasks-status";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import UserInformation from "@/src/models/UserInformation";
import {Q} from "@nozbe/watermelondb";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {useQRPayload} from "@/src/hooks/useQRPayload";

type RootStackParamList = {
    TaskDetails: { taskId: string };
};

function TaskDetailsPage() {
    const navigation = useNavigation();
    const { params } = useRoute<RouteProp<RootStackParamList, 'TaskDetails'>>();
    const [qrModalVisible, setQrModalVisible] = useState(false);

    const [task, setTask] = useState<Task | null>(null);
    useEffect(() => {
        const sub = database.get<Task>('tasks')
            .findAndObserve(params.taskId)
            .subscribe(setTask);
        return () => sub.unsubscribe();
    }, [params.taskId]);

    const [allAttempts, setAllAttempts] = useState<TaskAttempt[]>([]);
    const [latestAttempt, setLatestAttempt] = useState<TaskAttempt | null>(null);
    useEffect(() => {
        const sub = database.get<TaskAttempt>('task_attempts')
            .query(Q.where('task_id', params.taskId), Q.sortBy('created_at', Q.desc))
            .observe()
            .subscribe(results => {
                setAllAttempts(results);
                setLatestAttempt(results[0] ?? null);
            });
        return () => sub.unsubscribe();
    }, [params.taskId]);

    const [user, setUser] = useState<UserInformation | null>(null);
    useEffect(() => {
        const sub = database.get<UserInformation>('user_informations')
            .query(Q.take(1))
            .observe()
            .subscribe(results => setUser(results[0] ?? null));
        return () => sub.unsubscribe();
    }, []);

    const [competencyName, setCompetencyName] = useState<string | null>(null);
    useEffect(() => {
        if (!task) return;
        task.competency.fetch().then(c => {
            console.log('competency fetched:', c)
            console.log('competency name:', c?.competencyName)
            console.log('competency _raw:', c?._raw)
            setCompetencyName(c?.competencyName ?? null)
        });
    }, [task]);

    const { payload, expiresIn, generate, reset } = useQRPayload(task, latestAttempt, user);

    const handleToggleStar = async () => {
        if (!task) return;
        try {
            await database.write(async () => {
                await task.update(t => { t.isStarred = !t.isStarred; });
            });
        } catch {
            toast.error("Failed to update star status");
        }
        toast.success("Star status updated");
    };

    const handleMarkCompleted = async () => {
        if (!task) return;
        try {
            await database.write(async () => {
                // If there's an existing incomplete/redo attempt, update it.
                // Otherwise create a new one.
                if (latestAttempt && (latestAttempt.status === TaskAttemptStatus.incomplete ||
                    latestAttempt.status === TaskAttemptStatus.redo)) {
                    await latestAttempt.update(a => {
                        a.status       = TaskAttemptStatus.completed;
                        a.completedAt  = new Date();
                    });
                } else {
                    await database.get<TaskAttempt>('task_attempts').create(a => {
                        a.taskId      = task.id;
                        a.status      = TaskAttemptStatus.completed;
                        a.completedAt = new Date();
                    });
                }
            });
            toast.success("Task marked as completed");
        } catch {
            toast.error("Failed to mark task as completed");
        }
    };

    const handleOpenQR = () => {
        generate();
        setQrModalVisible(true);
    };

    const handleCloseQR = () => {
        reset();
        setQrModalVisible(false);
    };

    if (!task) return null;

    const currentStatus = latestAttempt?.status ?? null;
    const statusConfig  = getStatusConfig(currentStatus);
    const StatusIcon    = statusConfig.icon;

    const renderActionButton = () => {
        if (!currentStatus || currentStatus === TaskAttemptStatus.incomplete || currentStatus === TaskAttemptStatus.redo) {
            return (
                <Button
                    size="$5"
                    backgroundColor={colors.primary}
                    borderRadius="$5"
                    onPress={handleMarkCompleted}
                    iconAfter={<CheckCircle size={18} color={colors.white} />}
                >
                    <Text fontWeight="700" color={colors.white} fontSize={15}>
                        Mark Task as Completed
                    </Text>
                </Button>
            );
        }

        if (currentStatus === TaskAttemptStatus.completed) {
            return (
                <Button
                    size="$5"
                    backgroundColor={colors.primary}
                    borderRadius="$5"
                    onPress={handleOpenQR}
                    iconAfter={<QrCode size={18} color={colors.white} />}
                >
                    <Text fontWeight="700" color={colors.white} fontSize={15}>
                        Create Signature QR Code
                    </Text>
                </Button>
            );
        }

        // Approved — no action
        return null;
    };
    console.log('task:', task)
    console.log('task.competency:', task.competency)
    // console.log('task.category:', task.category)

    const expiryColor = expiresIn > 30 ? colors.success : expiresIn > 10 ? colors.warning : colors.danger;

    return (
        <YStack flex={1} marginTop={20} backgroundColor={colors.background}>
            <XStack
                paddingTop="$6"
                paddingHorizontal="$4"
                paddingBottom="$3"
                alignItems="center"
                justifyContent="space-between"
                backgroundColor={colors.white}
                borderBottomWidth={1}
                borderBottomColor={colors.border}
            >
                <Button
                    circular size="$3" backgroundColor="transparent"
                    onPress={() => navigation.goBack()}
                    icon={<ChevronLeft size={24} color={colors.primary} />}
                />
                <SizableText fontWeight="700" color={colors.primary}>Task Details</SizableText>

                { task.category != "Steering Certificate" &&
                    <Button
                        circular size="$3" backgroundColor="transparent"
                        onPress={handleToggleStar}
                        icon={
                            <Star
                                size={22}
                                color={task.isStarred ? colors.star : colors.textSecondary}
                                fill={task.isStarred ? colors.star : "transparent"}
                            />
                        }
                    />
                }

            </XStack>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: "$5" }}>
                <XStack marginBottom="$4">
                    <XStack
                        backgroundColor={statusConfig.bg}
                        paddingHorizontal="$3" paddingVertical="$1.5"
                        borderRadius="$10" alignItems="center" gap="$1.5"
                    >
                        <StatusIcon size={13} color={statusConfig.color} />
                        <Text fontSize={12} fontWeight="700" color={statusConfig.color}
                              textTransform="uppercase" letterSpacing={0.5}>
                            {statusConfig.label}
                        </Text>
                    </XStack>
                </XStack>

                <SizableText size="$7" fontWeight="819" color={colors.primary} letterSpacing={-0.5}
                             marginBottom="$3" lineHeight={34}>
                    {task.title}
                </SizableText>

                <Separator marginBottom="$4" borderColor={colors.border} />

                {task.description && (
                    <YStack marginBottom="$6">
                        <Text fontSize={13} fontWeight="700" color={colors.textSecondary}
                              textTransform="uppercase" letterSpacing={1} marginBottom="$2">
                            Description
                        </Text>
                        <Text fontSize={15} color={colors.textPrimary} lineHeight={24} fontWeight="400">
                            {task.description}
                        </Text>
                    </YStack>
                )}

                {competencyName && (
                    <XStack alignItems="center" gap="$3" backgroundColor={colors.white} padding="$3"
                            borderRadius="$4" borderColor={colors.border} borderWidth={1} marginBottom="$3">
                        <XStack backgroundColor="#F0FDF4" padding="$2" borderRadius="$3">
                            <Tag size={16} color="#059669" />
                        </XStack>
                        <YStack>
                            <Text fontSize={11} fontWeight="600" color={colors.textSecondary}
                                  textTransform="uppercase" letterSpacing={0.5}>
                                Competence
                            </Text>
                            <Text fontSize={14} fontWeight="600" color={colors.textPrimary}>
                                {competencyName}
                            </Text>
                        </YStack>
                    </XStack>
                )}
                {allAttempts.filter(a => a.status !== TaskAttemptStatus.incomplete).length > 0 && (
                    <YStack marginTop="$4" marginBottom="$6">
                        <XStack alignItems="center" justifyContent="space-between" marginBottom="$3">
                            <SizableText size="$5" fontWeight="700" color={colors.primary}>
                                Past Feedback
                            </SizableText>
                            <SizableText size="$3" color={colors.textSecondary} fontWeight="600">
                                {allAttempts.filter(a => a.status !== TaskAttemptStatus.incomplete).length} entries
                            </SizableText>
                        </XStack>

                        <YStack gap="$3">
                            {allAttempts
                                .filter(attempt => attempt.status !== TaskAttemptStatus.incomplete)
                                .map((attempt) => {
                                    const isApproved = attempt.status === 'approved';
                                    const accentColor = isApproved ? colors.success : colors.warning;
                                    const accentBg = isApproved ? '#f0fdf4' : '#fffbeb';

                                    const captain = attempt.signedBy ?? "Captain";
                                    const date = attempt.completedAt
                                        ? new Intl.DateTimeFormat("en-GB", {
                                            day: "2-digit", month: "short", year: "numeric"
                                        }).format(new Date(attempt.completedAt))
                                        : "Unknown date";

                                    return (
                                        <XStack
                                            key={attempt.id}
                                            backgroundColor={colors.white}
                                            borderRadius="$3"
                                            overflow="hidden"
                                            borderColor={colors.border}
                                            borderWidth={1}
                                        >
                                            <YStack width={4} backgroundColor={accentColor} />

                                            <YStack flex={1} padding="$3" gap="$1.5">
                                                <XStack justifyContent="space-between" alignItems="flex-start">
                                                    <SizableText fontSize={14} fontWeight="700" color={colors.primary}>
                                                        {captain}
                                                    </SizableText>

                                                    <XStack
                                                        backgroundColor={accentBg}
                                                        paddingHorizontal="$2"
                                                        paddingVertical="$1"
                                                        borderRadius="$10"
                                                    >
                                                        <Text fontSize={11} fontWeight="800" color={accentColor}
                                                              textTransform="uppercase">
                                                            {isApproved ? "Approved" : attempt.status}
                                                        </Text>
                                                    </XStack>
                                                </XStack>

                                                <Text fontSize={12} color={colors.textSecondary} marginBottom="$1">
                                                    {date}
                                                </Text>

                                                {attempt.supervisorNotes ? (
                                                    <Text fontSize={14} color={colors.textPrimary} fontStyle="italic">
                                                        "{attempt.supervisorNotes}"
                                                    </Text>
                                                ) : null}
                                            </YStack>
                                        </XStack>
                                    );
                                })}
                        </YStack>
                    </YStack>
                )}

                <YStack marginTop="$4">
                    {renderActionButton()}
                </YStack>
            </ScrollView>

            <Sheet open={qrModalVisible} onOpenChange={(open : any) => { if (!open) handleCloseQR(); }}
                snapPoints={[85]}
                dismissOnSnapToBottom
            >
                <Sheet.Overlay />
                <Sheet.Frame padding="$5" alignItems="center" gap="$4">
                    <Sheet.Handle />

                    <XStack width="100%" justifyContent="flex-end">
                        <Button
                            circular size="$2" backgroundColor={colors.border}
                            onPress={handleCloseQR}
                            icon={<X size={16} color={colors.textSecondary} />}
                        />
                    </XStack>

                    <SizableText size="$6" fontWeight="700" color={colors.primary}>
                        Signature QR Code
                    </SizableText>

                    <Text fontSize={13} color={colors.textSecondary} textAlign="center">
                        Show this to your supervisor to sign off the task.
                    </Text>

                    {payload ? (
                        <YStack alignItems="center" gap="$3">
                            <YStack
                                padding="$3"
                                backgroundColor={colors.white}
                                borderRadius={12}
                                borderWidth={2}
                                borderColor={expiryColor}
                            >
                                <QRCode value={payload} size={200} />
                            </YStack>
                            <XStack
                                backgroundColor={expiresIn > 10 ? '#f0fdf4' : '#fef2f2'}
                                paddingHorizontal="$3" paddingVertical="$1.5"
                                borderRadius="$10" alignItems="center" gap="$2"
                            >
                                <Text fontSize={13} fontWeight="700" color={expiryColor}>
                                    Expires in {expiresIn}s
                                </Text>
                            </XStack>
                        </YStack>
                    ) : (
                        <YStack alignItems="center" gap="$3" paddingVertical="$6">
                            <Text fontSize={15} color={colors.textSecondary} textAlign="center">
                                QR code expired.
                            </Text>
                            <Button
                                size="$4" backgroundColor={colors.primary} borderRadius="$5"
                                onPress={generate}
                                iconAfter={<QrCode size={16} color={colors.white} />}
                            >
                                <Text fontWeight="700" color={colors.white}>Regenerate</Text>
                            </Button>
                        </YStack>
                    )}

                    {latestAttempt && (
                        <YStack
                            width="100%"
                            backgroundColor={colors.background}
                            borderRadius={10}
                            padding="$3"
                            gap="$1"
                        >
                            <Text fontSize={11} color={colors.textSecondary} fontWeight="600"
                                  textTransform="uppercase" letterSpacing={0.5}>
                                Encoded data
                            </Text>
                            <Text fontSize={13} color={colors.textPrimary}>{task.title}</Text>
                            <Text fontSize={13} color={colors.textSecondary}>
                                {user?.name ?? '—'}  ·  {latestAttempt.completedAt.toLocaleDateString()}
                            </Text>
                        </YStack>
                    )}
                </Sheet.Frame>
            </Sheet>
        </YStack>
    );
}

export default TaskDetailsPage;