import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useAppTheme } from '../src/store/themeStore';

export default function AppointmentDetailsScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { colors } = useAppTheme();
    const styles = createStyles(colors);

    // State management for form fields
    const [patientName, setPatientName] = useState('Sita Sharma');
    const [visitType, setVisitType] = useState('Follow-up');
    const [notes, setNotes] = useState('');

    // Date/Time State
    const [date, setDate] = useState(new Date());
    const [mode, setMode] = useState<'date' | 'time'>('date');
    const [show, setShow] = useState(false);

    const onChange = (event: any, selectedDate?: Date) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
    };

    const showMode = (currentMode: 'date' | 'time') => {
        setShow(true);
        setMode(currentMode);
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const formatDay = (date: Date) => {
        return date.toLocaleDateString('en-US', { weekday: 'long' });
    };

    const formatTime = (date: Date) => {
        let hours = date.getHours();
        const minutes = date.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        const strMinutes = minutes < 10 ? '0' + minutes : minutes;
        return { time: `${hours}:${strMinutes}`, ampm };
    };

    const { time, ampm } = formatTime(date);

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
                    <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Appointment</Text>
                <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
                    <Text style={styles.doneText}>Done</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Patient Field */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Patient</Text>
                    <View style={styles.inputWrapper}>
                        <MaterialIcons name="person-search" size={20} color={colors.textSub} style={styles.inputIconLeft} />
                        <TextInput
                            style={styles.input}
                            value={patientName}
                            onChangeText={setPatientName}
                            placeholder="Search patient name..."
                            placeholderTextColor={colors.textSub}
                        />
                        <MaterialIcons name="expand-more" size={20} color={colors.textSub} style={styles.inputIconRight} />
                    </View>
                </View>

                {/* Visit Type Field */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Visit Type</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            value={visitType}
                            onChangeText={setVisitType}
                            placeholderTextColor={colors.textSub}
                        />
                        <MaterialIcons name="unfold-more" size={20} color={colors.textSub} style={styles.inputIconRight} />
                    </View>
                </View>

                {/* Date & Time Grid */}
                <View style={styles.grid}>
                    {/* Date Card */}
                    <TouchableOpacity style={styles.timeCard} onPress={() => showMode('date')}>
                        <View style={[styles.iconCircle, { backgroundColor: colors.iconBg }]}>
                            <MaterialIcons name="calendar-today" size={24} color={colors.primary} />
                        </View>
                        <View style={styles.timeCardContent}>
                            <Text style={styles.timeLabel}>Date</Text>
                            <Text style={styles.timeValue}>{formatDate(date)}</Text>
                            <Text style={styles.timeSub}>{formatDay(date)}</Text>
                        </View>
                    </TouchableOpacity>

                    {/* Time Card */}
                    <TouchableOpacity style={styles.timeCard} onPress={() => showMode('time')}>
                        <View style={[styles.iconCircle, { backgroundColor: colors.iconBg }]}>
                            <MaterialIcons name="schedule" size={24} color="#F97316" />
                        </View>
                        <View style={styles.timeCardContent}>
                            <Text style={styles.timeLabel}>Time</Text>
                            <Text style={styles.timeValue}>{time}</Text>
                            <Text style={styles.timeSub}>{ampm}</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* DateTime Picker Modal/Inline */}
                {show && (
                    <DateTimePicker
                        testID="dateTimePicker"
                        value={date}
                        mode={mode}
                        is24Hour={false}
                        onChange={onChange}
                        style={{ width: '100%' }}
                        themeVariant={colors.isDark ? 'dark' : 'light'}
                    />
                )}

                {/* Notes Field */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Notes</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        value={notes}
                        onChangeText={setNotes}
                        placeholder="Add any internal notes about this appointment..."
                        placeholderTextColor={colors.textSub}
                        multiline
                        textAlignVertical="top"
                    />
                </View>

            </ScrollView>

            {/* Gradient Fade at Bottom - Optional or colored */}
            <View style={styles.bottomFade} />
        </SafeAreaView>
    );
}

const createStyles = (colors: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        height: 56,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.headerBg,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerBtn: {
        minWidth: 44,
        minHeight: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cancelText: {
        fontSize: 17,
        color: colors.primary,
    },
    doneText: {
        fontSize: 17,
        fontWeight: 'bold',
        color: colors.primary,
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: colors.textMain,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 96,
    },

    fieldGroup: {
        marginBottom: 24,
        marginTop: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSub,
        marginLeft: 4,
        marginBottom: 8,
    },
    inputWrapper: {
        position: 'relative',
        justifyContent: 'center',
    },
    input: {
        backgroundColor: colors.card,
        borderRadius: 12,
        height: 56,
        paddingHorizontal: 16,
        paddingLeft: 40, // For icon
        fontSize: 16,
        color: colors.textMain,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    inputIconLeft: {
        position: 'absolute',
        left: 12,
        zIndex: 1,
    },
    inputIconRight: {
        position: 'absolute',
        right: 12,
        zIndex: 1,
    },

    grid: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 24,
    },
    timeCard: {
        flex: 1,
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        height: 160,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 2,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    timeCardContent: {
        alignItems: 'center',
    },
    timeLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textSub,
        marginBottom: 4,
    },
    timeValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textMain,
    },
    timeSub: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.textSub,
    },

    textArea: {
        height: 120,
        paddingLeft: 16,
        paddingTop: 16,
    },

    bottomFade: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 32,
        backgroundColor: 'rgba(255,255,255,0)', // Keep transparent or adjust if needed
    }

});
