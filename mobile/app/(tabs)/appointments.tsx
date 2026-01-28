import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, RefreshControl, Platform, ActivityIndicator, SectionList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter, useFocusEffect } from 'expo-router';
import { useAuthStore } from '../../src/store/authStore';
import { useAppTheme } from '../../src/store/themeStore';
import Constants from 'expo-constants';

type Appointment = {
    id: string;
    date: string;
    type: string;
    status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED' | 'MISSED';
    notes?: string;
    patient: {
        name: string;
    };
};

export default function AppointmentsScreen() {
    const router = useRouter();
    const { token } = useAuthStore();
    const { colors } = useAppTheme();
    const styles = createStyles(colors);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [sections, setSections] = useState<{ title: string; data: Appointment[] }[]>([]);

    const getApiUrl = () => {
        const debuggerHost = Constants.expoConfig?.hostUri;
        const localhost = debuggerHost?.split(':').shift();
        return localhost
            ? `http://${localhost}:3000`
            : Platform.OS === 'android'
                ? 'http://10.0.2.2:3000'
                : 'http://localhost:3000';
    };

    const fetchAppointments = useCallback(async () => {
        try {
            const API_URL = getApiUrl();
            const response = await fetch(`${API_URL}/appointments`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (response.ok) {
                const data: Appointment[] = await response.json();

                // Group by Upcoming/Past
                const now = new Date();
                const upcoming = data.filter(a => new Date(a.date) >= now && a.status === 'SCHEDULED');
                const past = data.filter(a => new Date(a.date) < now || a.status !== 'SCHEDULED');

                setSections([
                    { title: 'Upcoming', data: upcoming },
                    { title: 'Past', data: past }
                ]);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [token]);

    useFocusEffect(
        useCallback(() => {
            fetchAppointments();
        }, [fetchAppointments])
    );

    const onRefresh = () => {
        setRefreshing(true);
        fetchAppointments();
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        let hours = date.getHours();
        const minutes = date.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        const strMinutes = minutes < 10 ? '0' + minutes : minutes;
        return { time: `${hours}:${strMinutes}`, ampm };
    };

    const formatDate = (dateString: string) => {
        // Simple "Today", "Yesterday", or "Oct 24"
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (date.toDateString() === now.toDateString()) return 'Today';

        // Approximate check for yesterday
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';

        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'SCHEDULED': return colors.primary;
            case 'MISSED': return colors.danger; // Using theme danger
            case 'CANCELLED': return colors.danger;
            case 'COMPLETED': return colors.textSub; // Using theme textSub for gray
            default: return colors.textSub;
        }
    };

    const AppointmentCard = ({ appointment }: { appointment: Appointment }) => {
        const { time, ampm } = formatTime(appointment.date);
        const statusColor = getStatusColor(appointment.status);
        const dateLabel = formatDate(appointment.date);

        return (
            <TouchableOpacity
                style={styles.card}
                activeOpacity={0.9}
                onPress={() => router.push({
                    pathname: '/appointment-actions',
                    params: { id: appointment.id }
                })}
            >
                {/* Left Stripe */}
                <View style={[styles.cardStripe, { backgroundColor: statusColor }]} />

                {/* Content */}
                <View style={styles.cardContent}>
                    {/* Header Row: Status Label & Date/Location */}
                    <View style={styles.cardHeader}>
                        <Text style={[styles.statusLabel, { color: statusColor }]}>
                            {appointment.status}
                        </Text>
                        <View style={styles.metaRow}>
                            <MaterialIcons name={appointment.type?.toLowerCase().includes('consult') ? 'videocam' : 'location-on'} size={14} color={colors.textSub} />
                            <Text style={styles.metaText}>{appointment.type}</Text>
                        </View>
                    </View>

                    {/* Title */}
                    <Text style={styles.appointmentTitle}>{appointment.notes || 'Routine Checkup'}</Text>

                    {/* Patient Row */}
                    <View style={styles.patientRow}>
                        <View style={styles.avatar}>
                            {/* Placeholder Avatar */}
                        </View>
                        <View>
                            <Text style={styles.patientName}>{appointment.patient.name}</Text>
                            <Text style={styles.patientId}>{dateLabel}</Text>
                        </View>
                    </View>
                </View>

                {/* Right Side: Time */}
                <View style={styles.timeContainer}>
                    <Text style={styles.timeDigits}>{time}</Text>
                    <Text style={styles.timeAmpm}>{ampm}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <View style={{ width: 40 }} />
                <Text style={styles.headerTitle}>Appointments</Text>
                <TouchableOpacity style={styles.filterBtn}>
                    <MaterialIcons name="filter-list" size={24} color={colors.textMain} />
                </TouchableOpacity>
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            ) : (
                <SectionList
                    sections={sections}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
                    renderSectionHeader={({ section: { title } }) => (
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>{title}</Text>
                            {title === 'Upcoming' && (
                                <View style={[styles.todayBadge, { backgroundColor: colors.iconBg }]}>
                                    <Text style={[styles.todayText, { color: colors.primary }]}>Today</Text>
                                </View>
                            )}
                        </View>
                    )}
                    renderItem={({ item }) => <AppointmentCard appointment={item} />}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>No appointments found</Text>
                    }
                    stickySectionHeadersEnabled={false}
                />
            )}

            {/* FAB */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/appointment-details')}
            >
                <MaterialIcons name="add" size={28} color="#FFF" />
            </TouchableOpacity>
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
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.textMain,
    },
    filterBtn: {
        padding: 8,
        borderRadius: 20,
    },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    listContent: { padding: 16, paddingBottom: 100 },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        marginTop: 8,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.textMain,
    },
    todayBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    todayText: {
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
    },

    card: {
        backgroundColor: colors.card,
        borderRadius: 8,
        marginBottom: 16,
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: 'hidden',
    },
    cardStripe: {
        width: 4,
        marginVertical: 16,
        borderTopRightRadius: 4,
        borderBottomRightRadius: 4,
    },
    cardContent: {
        flex: 1,
        padding: 16,
        paddingLeft: 12,
        justifyContent: 'space-between',
        gap: 12,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statusLabel: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    metaText: {
        fontSize: 12,
        color: colors.textSub,
    },
    appointmentTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.textMain,
    },
    patientRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: colors.iconBg,
    },
    patientName: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textMain,
    },
    patientId: {
        fontSize: 12,
        color: colors.textSub,
    },
    timeContainer: {
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingRight: 16,
        borderLeftWidth: 1,
        borderLeftColor: colors.border,
        minWidth: 80,
    },
    timeDigits: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.textMain,
    },
    timeAmpm: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.textSub,
        textTransform: 'uppercase',
    },
    emptyText: {
        textAlign: 'center',
        color: colors.textSub,
        marginTop: 20
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
    }
});
