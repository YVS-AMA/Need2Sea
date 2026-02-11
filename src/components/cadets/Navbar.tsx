import {TouchableOpacity,Text ,View} from "react-native";
import {colors, styles} from "@/src/constants/style";
import {Ionicons} from "@expo/vector-icons";

type Tab = 'home' | 'calendar' | 'tasks';

interface NavbarProps {
    activeTab?: Tab;
    onCalendarPress?: () => void;
    onHomePress?: () => void;
    onTasksPress?: () => void;
}

function Navbar({
    activeTab = 'home',
    onCalendarPress,
    onHomePress,
    onTasksPress}: NavbarProps) {

    return (
        <View style={styles.navbarContainer}>
            <View style={styles.navbar}>
                <TouchableOpacity style={styles.navButton} onPress={onCalendarPress}>
                    <Ionicons name={activeTab === 'calendar' ? 'calendar' : 'calendar-outline'}
                              size={26}
                              color={activeTab === 'calendar' ? colors.secondary : colors.primary}/>
                    <Text style={[styles.navLabel, activeTab === 'calendar' && {color: colors.secondary}]}>Calendar
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.navButtonCenter}
                    onPress={onHomePress}
                >
                    <View style={styles.centerIconContainer}>
                        <Ionicons name="boat" size={30} color={colors.white} />
                    </View>
                    <Text style={styles.navLabel}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.navButton}
                    onPress={onTasksPress}>
                    <Ionicons
                        name={activeTab === 'tasks' ? 'list' : 'list-outline'}
                        size={26}
                        color={activeTab === 'tasks' ? colors.secondary : colors.primary}/>
                    <Text style={[ styles.navLabel, activeTab === 'tasks' && { color: colors.secondary }]}>
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default Navbar;
