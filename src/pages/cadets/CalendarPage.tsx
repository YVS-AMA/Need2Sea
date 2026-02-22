import {CadetTask} from "@/src/model/cadets/tasks";
import {useMemo, useState} from "react";
import {colors} from "@/src/constants/style";
import {ScrollView, XStack, YStack, Text, Button, SizableText} from "tamagui";
import { Calendar, DateData } from 'react-native-calendars';
import CalendarTaskCard from "@/src/components/cadets/tasks/calendar-page/CalendarTaskCard";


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
        <YStack flex={1} backgroundColor={colors.background}>
            <YStack backgroundColor={colors.white} paddingTop="$6"
                    paddingBottom="$4" paddingHorizontal="$4" borderBottomColor={colors.border}
                    borderBottomWidth={1} shadowColor="rgba(0,0,0,0.04)" shadowRadius={8}
                    shadowOffset={{ width: 0, height: 2 }}
            >
                <XStack marginBottom="$1" alignItems="center" justifyContent="space-between">
                    <SizableText size="$8" fontWeight="812" color={colors.primary} letterSpacing={-1}
                    >
                        My Tasks
                    </SizableText>
                </XStack>

            </YStack>
            <Calendar current={selectedDate} markedDates={markedDates}
                      onDayPress={(day: DateData) => setSelectedDate(day.dateString)}
                      style={{ paddingBottom: 10, paddingLeft: 25, paddingRight: 25,}}
                      theme={{backgroundColor: colors.background, calendarBackground: colors.white,
                          textSectionTitleColor: colors.secondary, selectedDayBackgroundColor: colors.primary,
                          selectedDayTextColor: colors.white, todayTextColor: colors.accent,
                          dayTextColor: colors.textPrimary, arrowColor: colors.primary, monthTextColor: colors.primary,
                          indicatorColor: colors.primary
                      }}
            />
            <ScrollView p="$4">
                <XStack jc="space-between" ai="center" mb="$4">
                    <Text fontWeight="bold" fontSize={18} color={colors.textSecondary}>
                        Tasks for {selectedDate}
                    </Text>
                    {/*TO DO - when we have some data*/}
                    {/*<Button size="$3" circular backgroundColor={colors.secondary} onPress={()}>} */}
                    {/*    Add Undone*/}
                    {/*</Button>*/}
                </XStack>
                {tasksForSelectedDate.length > 0 ? (
                    tasksForSelectedDate.map(task => (
                        <CalendarTaskCard key={task.id} task={task}/>
                    ))
                ) : (
                    <YStack ai="center" p="$8" opacity={0.5}>
                        <Text color={colors.textSecondary}>
                            No tasks scheduled for this day.
                        </Text>
                    </YStack>
                )}
            </ScrollView>
        </YStack>

    )
}

export default CadetCalendarPage;