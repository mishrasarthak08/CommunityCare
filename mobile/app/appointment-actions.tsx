import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTheme } from '../src/store/themeStore';

export default function AppointmentActionsScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { id } = params;

    const { colors } = useAppTheme();
    const styles = createStyles(colors);

    const DetailItem = ({ icon, label, value }: { icon: keyof typeof MaterialIcons.glyphMap, label: string, value: string }) => (
        <View style={styles.detailItem}>
            <View style={styles.detailIconContainer}>
                <MaterialIcons name={icon} size={20} color={colors.primary} />
            </View>
            <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>{label}</Text>
                <Text style={styles.detailValue}>{value}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <MaterialIcons name="arrow-back-ios-new" size={24} color={colors.textMain} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Appointment Details</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Main Card */}
                <View style={styles.card}>
                    <View style={styles.cardAccent} />
                    <View style={styles.cardBody}>

                        {/* Patient Header */}
                        <View style={styles.patientHeader}>
                            <View style={styles.patientInfo}>
                                <View style={styles.avatar}>
                                    {/* Placeholder */}
                                </View>
                                <View>
                                    <Text style={styles.patientLabel}>Patient</Text>
                                    <Text style={styles.patientName}>Sita Sharma</Text>
                                </View>
                            </View>
                            <View style={[styles.badge, { backgroundColor: colors.iconBg }]}>
                                <Text style={styles.badgeText}>Upcoming</Text>
                            </View>
                        </View>

                        {/* Title Section */}
                        <View style={styles.titleSection}>
                            <Text style={styles.aptTitle}>Diabetes Follow-up</Text>
                            <Text style={styles.aptSubtitle}>Regular monthly check-in</Text>
                        </View>

                        {/* Details List */}
                        <View style={styles.detailsList}>
                            <DetailItem icon="calendar-today" label="Date" value="Oct 25, 2024" />
                            <DetailItem icon="schedule" label="Time" value="10:30 AM" />
                            <View style={styles.detailItem}>
                                <View style={styles.detailIconContainer}>
                                    <MaterialIcons name="videocam" size={20} color={colors.primary} />
                                </View>
                                <View style={[styles.detailContent, { borderBottomWidth: 0 }]}>
                                    <Text style={styles.detailLabel}>Location</Text>
                                    <View style={styles.locationRow}>
                                        <Text style={styles.detailValue}>Virtual Consultation</Text>
                                        <MaterialIcons name="open-in-new" size={20} color={colors.primary} />
                                    </View>
                                </View>
                            </View>
                        </View>

                    </View>
                </View>

                {/* Status Actions */}
                <View style={styles.sectionBtn}>
                    <Text style={styles.sectionHeader}>Update Status</Text>
                    <View style={styles.buttonStack}>
                        {/* Mark Completed */}
                        <TouchableOpacity style={styles.successBtn}>
                            <MaterialIcons name="check-circle" size={24} color="#FFF" />
                            <Text style={styles.successBtnText}>Mark Completed</Text>
                        </TouchableOpacity>

                        <View style={styles.btnRow}>
                            {/* Mark Missed */}
                            <TouchableOpacity style={styles.dangerBtn}>
                                <MaterialIcons name="cancel" size={20} color={colors.danger} />
                                <Text style={styles.dangerBtnText}>Mark Missed</Text>
                            </TouchableOpacity>

                            {/* Reschedule */}
                            <TouchableOpacity style={styles.rescheduleBtn}>
                                <MaterialIcons name="event-repeat" size={20} color={colors.textMain} />
                                <Text style={styles.rescheduleBtnText}>Reschedule</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Edit Actions */}
                <View style={styles.footerActions}>
                    <TouchableOpacity
                        style={styles.editBtn}
                        onPress={() => router.push({
                            pathname: '/appointment-edit',
                            params: { id: id }
                        })}
                    >
                        <MaterialIcons name="edit" size={20} color={colors.textSub} />
                        <Text style={styles.editBtnText}>Edit Details</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.deleteBtn}>
                        <MaterialIcons name="delete" size={18} color="#F87171" />
                        <Text style={styles.deleteBtnText}>Delete Appointment</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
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
    backBtn: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 22,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textMain,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 40,
    },

    // Card Styles
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        shadowColor: 'rgba(0,0,0,0.03)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 20,
        elevation: 2,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: 24,
        overflow: 'hidden',
    },
    cardAccent: {
        height: 6,
        backgroundColor: colors.primary, // Using primary since accent was hardcoded similar to primary
        opacity: 0.8,
    },
    cardBody: {
        padding: 20,
    },

    // Patient Header
    patientHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    patientInfo: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.iconBg,
        borderWidth: 2,
        borderColor: colors.card,
    },
    patientLabel: {
        fontSize: 12,
        color: colors.textSub,
        fontWeight: '500',
        marginBottom: 2,
    },
    patientName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textMain,
        lineHeight: 18,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    badgeText: {
        color: colors.primary,
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },

    // Title Section
    titleSection: {
        marginBottom: 24,
    },
    aptTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.textMain,
        letterSpacing: -0.5,
    },
    aptSubtitle: {
        fontSize: 14,
        color: colors.textSub,
        marginTop: 4,
    },

    // Details List
    detailsList: {
        gap: 16,
    },
    detailItem: {
        flexDirection: 'row',
        gap: 16,
        alignItems: 'center',
    },
    detailIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: colors.iconBg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    detailContent: {
        flex: 1,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        paddingBottom: 16,
        justifyContent: 'center',
    },
    detailLabel: {
        fontSize: 10,
        fontWeight: 'bold',
        color: colors.textSub,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    detailValue: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textMain,
        marginTop: 2,
    },
    locationRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    // Section Button
    sectionBtn: {
        marginTop: 8,
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.textSub,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    buttonStack: {
        gap: 12,
    },
    successBtn: {
        backgroundColor: colors.success,
        height: 56,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        shadowColor: colors.success,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 3,
    },
    successBtnText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    btnRow: {
        flexDirection: 'row',
        gap: 12,
    },
    dangerBtn: {
        flex: 1,
        height: 48,
        backgroundColor: colors.surface, // Was light red/bg color. Using surface for now with colored border
        borderWidth: 1,
        borderColor: colors.danger,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    dangerBtnText: {
        color: colors.danger,
        fontWeight: 'bold',
        fontSize: 14,
    },
    rescheduleBtn: {
        flex: 1,
        height: 48,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    rescheduleBtnText: {
        color: colors.textMain,
        fontWeight: 'bold',
        fontSize: 14,
    },

    // Footer Actions
    footerActions: {
        marginTop: 24,
        gap: 16,
    },
    editBtn: {
        height: 48,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    editBtnText: {
        color: colors.textMain,
        fontSize: 16,
        fontWeight: 'bold',
    },
    deleteBtn: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        padding: 8,
    },
    deleteBtnText: {
        color: colors.danger,
        fontSize: 14,
        fontWeight: '600',
    }
});
