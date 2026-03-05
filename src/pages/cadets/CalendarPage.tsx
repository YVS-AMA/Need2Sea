import {CadetTask} from "@/src/model/cadets/tasks";
import React, {useMemo, useState} from "react";
import {colors} from "@/src/constants/style";
import {ScrollView, XStack, YStack, Text, SizableText} from "tamagui";
import { Calendar, DateData } from 'react-native-calendars';
import CalendarTaskCard from "@/src/components/cadets/tasks/calendar-page/CalendarTaskCard";
import {Theme} from "@tamagui/web";
import {Inbox} from "@tamagui/lucide-icons";
import Navbar from "@/src/components/cadets/Navbar";


const mockTasks: CadetTask[] = [
    { id: '1', title: 'Navigation Drill', status: 'finished', completed: true, startDate: new Date('2026-02-20') },
    { id: '2', title: 'Uniform Inspection', status: 'undone', completed: false, startDate: new Date('2026-02-22') },
];

function CadetCalendarPage() {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    const markedDates = useMemo(() => {
        const marks: any = {}

        mockTasks.forEach(task => {
            const dateStr = task.startDate?.toISOString().split('T')[0];
            if (dateStr) {
                marks[dateStr] = { marked: true, dotColor: task.completed ? colors.success : colors.warning,
                selected: dateStr === selectedDate, selectedColor: colors.primary}
            }
        })
        if (!!marks[selectedDate]) {
            marks[selectedDate] = {
                selected: true, selectedColor: colors.primary
            }
        }
        return marks;
    }, [selectedDate]);

    const tasksForSelectedDate = mockTasks.filter(
        task => task.startDate?.toISOString().split('T')[0] === selectedDate
    )

    return (
        <Theme name="light">
        <YStack flex={1} backgroundColor={colors.background}>
            <YStack backgroundColor={colors.white} paddingTop="$6"
                    paddingBottom="$4" paddingHorizontal="$4" borderBottomColor={colors.border}
                    borderBottomWidth={1} shadowColor="rgba(0,0,0,0.04)" shadowRadius={8}
                    shadowOffset={{ width: 0, height: 2 }}
            >
                <XStack marginBottom="$1" alignItems="center" justifyContent="space-between">
                    <SizableText size="$8" fontWeight="812" color={colors.primary} letterSpacing={-1}>
                        My Tasks
                    </SizableText>
                </XStack>
                <Text fontSize={13} color={colors.textSecondary} marginBottom="$3">
                    {tasksForSelectedDate.length} tasks scheduled
                </Text>
            </YStack>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }} >
                <Calendar current={selectedDate} markedDates={markedDates}
                    onDayPress={(day: DateData) => setSelectedDate(day.dateString)}
                    style={{ paddingBottom: 10, paddingLeft: 25, paddingRight: 25 }}
                    theme={{ backgroundColor: colors.background, calendarBackground: colors.white,
                        textSectionTitleColor: colors.secondary, selectedDayBackgroundColor: colors.primary,
                        selectedDayTextColor: colors.white, todayTextColor: colors.accent,
                        dayTextColor: colors.textPrimary, arrowColor: colors.primary, monthTextColor: colors.primary,
                        indicatorColor: colors.primary, textDayFontWeight: '600', textMonthFontWeight: '700',
                        textDayHeaderFontWeight: '700',
                    }}
                />

                <XStack paddingHorizontal="$4" alignItems="center" justifyContent="space-between" marginBottom="$3"
                        marginTop="$4"
                >
                    <Text fontSize={12} fontWeight="700" color={colors.textSecondary} textTransform="uppercase"
                          letterSpacing={0.8}>
                        Tasks for {selectedDate}
                    </Text>
                    <Text fontSize={13} fontWeight="500" color={colors.textSecondary}>
                        {tasksForSelectedDate.length} shown
                    </Text>
                </XStack>

                <YStack paddingHorizontal="$4" gap="$3">
                    {tasksForSelectedDate.length > 0 ? (
                        tasksForSelectedDate.map(task => (
                            <CalendarTaskCard key={task.id} task={task} />
                        ))
                    ) : (
                        <YStack alignItems="center" justifyContent="center" paddingVertical="$10" gap="$2">
                            <Inbox size={48} color={colors.accent} />
                            <Text fontSize={16} fontWeight="700" color={colors.textSecondary} marginTop="$2">
                                No tasks scheduled
                            </Text>
                            <Text fontSize={13} color={colors.accent}>
                                Pick a different day
                            </Text>
                        </YStack>
                    )}
                </YStack>
            </ScrollView>
            <Navbar currentRoute={"Settings"}/>
        </YStack>
        </Theme>
    )
}

export default CadetCalendarPage;