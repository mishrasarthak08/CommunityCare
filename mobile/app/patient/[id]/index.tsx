import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, StatusBar, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams, Stack } from 'expo-router';
import { useAppTheme } from '../../../src/store/themeStore';

export default function PatientDetailsScreen() {
    const { id } = useLocalSearchParams();
    const [activeTab, setActiveTab] = useState('Overview');
    const { colors, isDark } = useAppTheme();
    const styles = createStyles(colors);

    const handleMenuPress = () => {
        Alert.alert(
            'Options',
            'Choose an action',
            [
                {
                    text: 'Edit Patient',
                    onPress: () => router.push(`/patient/${id}/edit`),
                },
                {
                    text: 'Edit Medication',
                    onPress: () => router.push(`/patient/${id}/medication/edit`),
                },
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
            ]
        );
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'Medications':
                return (
                    <View style={styles.tabContent}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionHeaderTitle}>Active Prescriptions</Text>
                            <Text style={styles.sectionHeaderLink}>See History</Text>
                        </View>

                        {/* Metformin */}
                        <View style={styles.medCard}>
                            <View style={styles.medCardTop}>
                                <View style={styles.medInfo}>
                                    <View style={[styles.medIconBox, { backgroundColor: isDark ? 'rgba(0,102,204,0.2)' : '#EFF6FF' }]}>
                                        <MaterialIcons name="local-pharmacy" size={24} color={colors.primary} />
                                    </View>
                                    <View>
                                        <Text style={styles.medName}>Metformin</Text>
                                        <Text style={styles.medDosage}>500 mg • Tablet</Text>
                                    </View>
                                </View>
                                <View style={[styles.statusBadge, { backgroundColor: isDark ? 'rgba(16,185,129,0.2)' : '#DCFCE7' }]}>
                                    <Text style={[styles.statusText, { color: colors.success }]}>Active</Text>
                                </View>
                            </View>
                            <View style={styles.scheduleRow}>
                                <MaterialIcons name="schedule" size={18} color={colors.textSub} />
                                <Text style={styles.scheduleText}>Daily at <Text style={styles.scheduleTime}>08:00, 20:00</Text></Text>
                            </View>
                            <View style={styles.medActions}>
                                <TouchableOpacity style={styles.editButton}>
                                    <MaterialIcons name="edit" size={20} color={colors.textSub} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.markTakenButton}>
                                    <MaterialIcons name="check" size={20} color={colors.primary} />
                                    <Text style={styles.markTakenText}>Mark taken</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Lisinopril */}
                        <View style={styles.medCard}>
                            <View style={styles.medCardTop}>
                                <View style={styles.medInfo}>
                                    <View style={[styles.medIconBox, { backgroundColor: isDark ? 'rgba(249,115,22,0.2)' : '#FFF7ED' }]}>
                                        <MaterialIcons name="medication-liquid" size={24} color="#F97316" />
                                    </View>
                                    <View>
                                        <Text style={styles.medName}>Lisinopril</Text>
                                        <Text style={styles.medDosage}>10 mg • Oral Solution</Text>
                                    </View>
                                </View>
                                <View style={[styles.statusBadge, { backgroundColor: isDark ? 'rgba(16,185,129,0.2)' : '#DCFCE7' }]}>
                                    <Text style={[styles.statusText, { color: colors.success }]}>Active</Text>
                                </View>
                            </View>
                            <View style={styles.scheduleRow}>
                                <MaterialIcons name="schedule" size={18} color={colors.textSub} />
                                <Text style={styles.scheduleText}>Daily at <Text style={styles.scheduleTime}>09:00</Text></Text>
                            </View>
                            <View style={styles.medActions}>
                                <TouchableOpacity style={styles.editButton}>
                                    <MaterialIcons name="edit" size={20} color={colors.textSub} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.markTakenButton}>
                                    <MaterialIcons name="check" size={20} color={colors.primary} />
                                    <Text style={styles.markTakenText}>Mark taken</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Insulin */}
                        <View style={styles.medCard}>
                            <View style={styles.medCardTop}>
                                <View style={styles.medInfo}>
                                    <View style={[styles.medIconBox, { backgroundColor: isDark ? 'rgba(147,51,234,0.2)' : '#FAF5FF' }]}>
                                        <MaterialIcons name="vaccines" size={24} color="#9333EA" />
                                    </View>
                                    <View>
                                        <Text style={styles.medName}>Insulin Glargine</Text>
                                        <Text style={styles.medDosage}>20 Units • Injection</Text>
                                    </View>
                                </View>
                                <View style={[styles.statusBadge, { backgroundColor: isDark ? 'rgba(234,179,8,0.2)' : '#FEF9C3' }]}>
                                    <Text style={[styles.statusText, { color: '#854D0E' }]}>Review</Text>
                                </View>
                            </View>
                            <View style={styles.scheduleRow}>
                                <MaterialIcons name="schedule" size={18} color={colors.textSub} />
                                <Text style={styles.scheduleText}>Nightly at <Text style={styles.scheduleTime}>22:00</Text></Text>
                            </View>
                            <View style={styles.medActions}>
                                <TouchableOpacity style={styles.editButton}>
                                    <MaterialIcons name="edit" size={20} color={colors.textSub} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.markTakenButton}>
                                    <MaterialIcons name="check" size={20} color={colors.primary} />
                                    <Text style={styles.markTakenText}>Mark taken</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                );

            case 'Appointments':
                return (
                    <View style={styles.tabContent}>
                        {/* Upcoming */}
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionHeaderTitle}>Upcoming</Text>
                            <Text style={styles.sectionHeaderLink}>Sync Calendar</Text>
                        </View>

                        {/* Appointment 1 */}
                        <View style={styles.appCard}>
                            <View style={styles.appCardHeader}>
                                <View style={styles.appInfoLeft}>
                                    <View style={[styles.appIconBox, { backgroundColor: colors.iconBg }]}>
                                        <MaterialIcons name="local-hospital" size={22} color={colors.primary} />
                                    </View>
                                    <View>
                                        <Text style={styles.appName}>Diabetes Follow-up</Text>
                                        <Text style={styles.appDoctor}>Dr. Anjali Gupta</Text>
                                    </View>
                                </View>
                                <View style={[styles.appBadge, { backgroundColor: colors.iconBg, borderColor: colors.border }]}>
                                    <Text style={[styles.appBadgeText, { color: colors.primary }]}>Scheduled</Text>
                                </View>
                            </View>
                            <View style={styles.appTimeBox}>
                                <MaterialIcons name="calendar-today" size={18} color={colors.textSub} />
                                <Text style={styles.appTimeText}>Oct 24, 2023</Text>
                                <View style={styles.dotSeparator} />
                                <MaterialIcons name="schedule" size={18} color={colors.textSub} />
                                <Text style={styles.appTimeText}>10:30 AM</Text>
                            </View>
                            <View style={styles.appActions}>
                                <TouchableOpacity style={styles.appButtonOutline}>
                                    <Text style={styles.appButtonTextGray}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.appButtonPrimary}>
                                    <Text style={styles.appButtonTextBlue}>Reschedule</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Appointment 2 */}
                        <View style={styles.appCard}>
                            <View style={styles.appCardHeader}>
                                <View style={styles.appInfoLeft}>
                                    <View style={[styles.appIconBox, { backgroundColor: isDark ? 'rgba(147,51,234,0.1)' : '#FAF5FF' }]}>
                                        <MaterialIcons name="favorite" size={22} color="#9333EA" />
                                    </View>
                                    <View>
                                        <Text style={styles.appName}>Cardiology Consult</Text>
                                        <Text style={styles.appDoctor}>Dr. Rajesh Kumar</Text>
                                    </View>
                                </View>
                                <View style={[styles.appBadge, { backgroundColor: colors.iconBg, borderColor: colors.border }]}>
                                    <Text style={[styles.appBadgeText, { color: colors.primary }]}>Scheduled</Text>
                                </View>
                            </View>
                            <View style={styles.appTimeBox}>
                                <MaterialIcons name="calendar-today" size={18} color={colors.textSub} />
                                <Text style={styles.appTimeText}>Oct 28, 2023</Text>
                                <View style={styles.dotSeparator} />
                                <MaterialIcons name="schedule" size={18} color={colors.textSub} />
                                <Text style={styles.appTimeText}>02:15 PM</Text>
                            </View>
                            <View style={styles.appActions}>
                                <TouchableOpacity style={styles.appButtonOutline}>
                                    <Text style={styles.appButtonTextGray}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.appButtonPrimary}>
                                    <Text style={styles.appButtonTextBlue}>Reschedule</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Past */}
                        <View style={[styles.sectionHeaderRow, { marginTop: 16 }]}>
                            <Text style={styles.sectionHeaderTitle}>Past</Text>
                        </View>

                        {/* Past Appt 1 */}
                        <View style={[styles.appCard, { opacity: 0.8 }]}>
                            <View style={styles.appCardHeader}>
                                <View style={styles.appInfoLeft}>
                                    <View style={[styles.appIconBox, { backgroundColor: colors.surface }]}>
                                        <MaterialIcons name="science" size={22} color={colors.textSub} />
                                    </View>
                                    <View>
                                        <Text style={styles.appName}>Blood Work</Text>
                                        <Text style={styles.appDoctor}>Lab Corp Center</Text>
                                    </View>
                                </View>
                                <View style={[styles.appBadge, { backgroundColor: colors.surface, borderColor: 'transparent' }]}>
                                    <Text style={[styles.appBadgeText, { color: colors.textSub }]}>Completed</Text>
                                </View>
                            </View>
                            <View style={[styles.appTimeBox, { backgroundColor: 'transparent', paddingVertical: 0 }]}>
                                <Text style={styles.appTimeText}>Sep 15, 09:00 AM</Text>
                            </View>
                        </View>

                    </View>
                );

            case 'Notes':
                return (
                    <View style={styles.tabContent}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionHeaderTitle}>Clinical Notes</Text>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                <MaterialIcons name="tune" size={16} color={colors.primary} />
                                <Text style={styles.sectionHeaderLink}>Filter</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.timelineContainer}>
                            <View style={styles.timelineLine} />

                            {/* Note 1 */}
                            <View style={styles.timelineItem}>
                                <View style={[styles.timelineDot, { borderColor: colors.primary, backgroundColor: colors.iconBg }]} />
                                <View style={styles.noteCard}>
                                    <View style={styles.noteHeader}>
                                        <View style={styles.noteUser}>
                                            <View style={[styles.noteAvatar, { backgroundColor: colors.iconBg }]}>
                                                <Text style={[styles.noteInitials, { color: colors.primary }]}>DK</Text>
                                            </View>
                                            <View>
                                                <Text style={styles.noteAuthor}>Dr. Kapoor</Text>
                                                <Text style={styles.noteTime}>Today, 10:30 AM</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <Text style={styles.noteContent} numberOfLines={3}>
                                        Patient reports feeling significantly better after the dosage adjustment. BP is stable at 120/80. Advised to continue current diet plan.
                                    </Text>
                                    <View style={styles.noteFooter}>
                                        <Text style={styles.noteEditLink}>Edit</Text>
                                    </View>
                                </View>
                            </View>

                            {/* Note 2 */}
                            <View style={styles.timelineItem}>
                                <View style={[styles.timelineDot, { borderColor: colors.border, backgroundColor: colors.surface }]} />
                                <View style={styles.noteCard}>
                                    <View style={styles.pendingBadge}>
                                        <MaterialIcons name="sync" size={12} color="#EA580C" />
                                        <Text style={styles.pendingText}>Pending Sync</Text>
                                    </View>
                                    <View style={styles.noteHeader}>
                                        <View style={styles.noteUser}>
                                            <View style={[styles.noteAvatar, { backgroundColor: isDark ? 'rgba(147,51,234,0.1)' : '#F3E8FF' }]}>
                                                <Text style={[styles.noteInitials, { color: '#9333EA' }]}>NS</Text>
                                            </View>
                                            <View>
                                                <Text style={styles.noteAuthor}>Nurse Sarah</Text>
                                                <Text style={styles.noteTime}>Today, 08:15 AM</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <Text style={styles.noteContent} numberOfLines={3}>
                                        Routine home visit check. Patient complained of mild dizziness. Hydration encouraged. Vitals recorded in flow sheet.
                                    </Text>
                                    <View style={styles.noteFooter}>
                                        <Text style={styles.noteEditLink}>Edit</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                );

            case 'Activity':
                return (
                    <View style={{ flex: 1 }}>
                        {/* Date Header */}
                        <View style={styles.activityHeader}>
                            <Text style={styles.activityHeaderText}>Today, Oct 26</Text>
                        </View>

                        {/* Activity 1 */}
                        <View style={styles.activityRow}>
                            <View style={[styles.activityIcon, { backgroundColor: colors.iconBg }]}>
                                <MaterialIcons name="medication" size={20} color={colors.primary} />
                            </View>
                            <View style={styles.activityContent}>
                                <View style={styles.activityTop}>
                                    <Text style={styles.activityTitle}>Medication Added</Text>
                                    <Text style={styles.activityTime}>14:30</Text>
                                </View>
                                <Text style={styles.activityDetail}>Metformin 500 mg added by Dr. Ray</Text>
                                <View style={styles.activityMeta}>
                                    <MaterialIcons name="cloud-done" size={14} color={colors.textSub} />
                                    <Text style={styles.activityMetaText}>Synced from Cloud</Text>
                                </View>
                            </View>
                        </View>

                        {/* Date Header */}
                        <View style={styles.activityHeader}>
                            <Text style={styles.activityHeaderText}>Yesterday, Oct 25</Text>
                        </View>

                        {/* Activity 3 */}
                        <View style={styles.activityRow}>
                            <View style={[styles.activityIcon, { backgroundColor: isDark ? 'rgba(22,163,74,0.1)' : '#F0FDF4' }]}>
                                <MaterialIcons name="event-available" size={20} color="#16A34A" />
                            </View>
                            <View style={styles.activityContent}>
                                <View style={styles.activityTop}>
                                    <Text style={styles.activityTitle}>Appointment Completed</Text>
                                    <Text style={styles.activityTime}>09:00</Text>
                                </View>
                                <Text style={styles.activityDetail}>Routine Checkup with Dr. Smith</Text>
                                <View style={styles.activityMeta}>
                                    <MaterialIcons name="cloud-done" size={14} color={colors.textSub} />
                                    <Text style={styles.activityMetaText}>Synced from Cloud</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                );

            default: // Overview
                return (
                    <View style={styles.contentArea}>
                        {/* Quick Stats Grid */}
                        <View style={styles.grid}>
                            <View style={styles.statCard}>
                                <View style={[styles.iconCircle, { backgroundColor: colors.iconBg }]}>
                                    <MaterialIcons name="medication" size={20} color={colors.primary} />
                                </View>
                                <Text style={styles.statValue}>4</Text>
                                <Text style={styles.statLabel}>ACTIVE MEDS</Text>
                            </View>
                            <View style={styles.statCard}>
                                <View style={[styles.iconCircle, { backgroundColor: isDark ? 'rgba(147,51,234,0.1)' : '#FAF5FF' }]}>
                                    <MaterialIcons name="schedule" size={20} color="#9333EA" />
                                </View>
                                <Text style={styles.statValue}>2:00 PM</Text>
                                <Text style={styles.statLabel}>NEXT MED DUE</Text>
                            </View>
                        </View>

                        {/* Next Appointment */}
                        <View style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardTitle}>Next Appointment</Text>
                                <TouchableOpacity>
                                    <Text style={styles.linkText}>View all</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.appointmentRow}>
                                <View style={styles.dateBox}>
                                    <Text style={styles.month}>OCT</Text>
                                    <Text style={styles.day}>24</Text>
                                </View>
                                <View style={styles.appointmentInfo}>
                                    <Text style={styles.doctorName}>Dr. Rajesh Kumar</Text>
                                    <Text style={styles.specialty}>Endocrinologist • Follow-up</Text>
                                    <View style={styles.locationRow}>
                                        <MaterialIcons name="location-on" size={12} color={colors.textSub} />
                                        <Text style={styles.location}>Community Clinic, Room 302</Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        {/* Recent Vitals */}
                        <View style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardTitle}>Recent Vitals</Text>
                                <Text style={styles.updatedText}>Updated today</Text>
                            </View>

                            <View style={styles.vitalRow}>
                                <View style={styles.vitalInfo}>
                                    <View style={[styles.vitalIcon, { backgroundColor: isDark ? 'rgba(225,29,72,0.1)' : '#FFF1F2', borderColor: '#FECDD3' }]}>
                                        <MaterialIcons name="favorite" size={18} color="#E11D48" />
                                    </View>
                                    <View>
                                        <Text style={styles.vitalName}>Blood Pressure</Text>
                                        <Text style={styles.vitalLabel}>Normal Range</Text>
                                    </View>
                                </View>
                                <View style={styles.vitalValueContainer}>
                                    <Text style={styles.vitalValue}>128/82</Text>
                                    <Text style={styles.vitalUnit}>mmHg</Text>
                                </View>
                            </View>

                            <View style={styles.separator} />

                            <View style={styles.vitalRow}>
                                <View style={styles.vitalInfo}>
                                    <View style={[styles.vitalIcon, { backgroundColor: colors.iconBg, borderColor: '#BFDBFE' }]}>
                                        <MaterialIcons name="water-drop" size={18} color={colors.primary} />
                                    </View>
                                    <View>
                                        <Text style={styles.vitalName}>Blood Glucose</Text>
                                        <Text style={styles.vitalLabel}>Before meal</Text>
                                    </View>
                                </View>
                                <View style={styles.vitalValueContainer}>
                                    <Text style={styles.vitalValue}>110</Text>
                                    <Text style={styles.vitalUnit}>mg/dL</Text>
                                </View>
                            </View>
                        </View>

                    </View>
                );
        }
    };

    const renderFAB = () => {
        if (activeTab === 'Medications') {
            return (
                <TouchableOpacity style={styles.fab}>
                    <MaterialIcons name="add" size={32} color="#FFFFFF" />
                </TouchableOpacity>
            );
        }
        if (activeTab === 'Appointments') {
            return (
                <TouchableOpacity style={styles.fab}>
                    <MaterialIcons name="add" size={32} color="#FFFFFF" />
                </TouchableOpacity>
            );
        }
        if (activeTab === 'Notes') {
            return (
                <TouchableOpacity style={styles.fabExtended}>
                    <MaterialIcons name="add" size={24} color="#FFFFFF" />
                    <Text style={styles.fabText}>Add Note</Text>
                </TouchableOpacity>
            );
        }
        return null;
    };

    return (
        <View style={styles.mainContainer}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <Stack.Screen options={{ headerShown: false }} />
            <SafeAreaView style={styles.safeArea} edges={['top']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
                        <MaterialIcons name="arrow-back" size={24} color={colors.textMain} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Sita Sharma</Text>
                    <TouchableOpacity style={styles.iconButton} onPress={handleMenuPress}>
                        <MaterialIcons name="more-vert" size={24} color={colors.textMain} />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    {/* Profile Section */}
                    <View style={styles.profileSection}>
                        <View style={styles.profileContent}>
                            <View style={styles.avatarContainer}>
                                <Image
                                    source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVRCtSIcQ3XKCZwPhsLSP-quFnMZtD8-tLCm6DUMkA1AScUFd5kYxygYFrJq-iQPwa9lmAOanBfxNYogSIfsl5NVcP5lNXD8Z8Y1PKrmXvyhpTR2tiPg3ayg1Q6RXP0YDopVJs9vqdH5IGinY1qwKZk7Mtag--2DCxfKvP3dLoIVxnCHh-1vFFaBX3gyjPa-sMLIzCDXT_PxS3iM_2reETQbiGBq3Ah9qjG4bbnNBhA4Mr6RboRCQedxobmurpf-iZGf6et1TZFi0" }}
                                    style={styles.avatar}
                                />
                            </View>
                            <View style={styles.profileInfo}>
                                <View style={styles.profileHeader}>
                                    <View>
                                        <Text style={styles.name}>Sita Sharma</Text>
                                        <Text style={styles.demographics}>Female, 68 yrs</Text>
                                    </View>
                                    <View style={[styles.riskBadge, { backgroundColor: '#FEE2E2' }]}>
                                        <Text style={[styles.riskText, { color: '#991B1B' }]}>High Risk</Text>
                                    </View>
                                </View>
                                <View style={styles.contactRow}>
                                    <View style={styles.contactItem}>
                                        <MaterialIcons name="badge" size={16} color={colors.textSub} />
                                        <Text style={styles.contactText}>ID: #88392</Text>
                                    </View>
                                    <View style={styles.contactItem}>
                                        <MaterialIcons name="call" size={16} color={colors.textSub} />
                                        <Text style={styles.contactText}>+91 98...</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Sticky Tab Bar */}
                    <View style={styles.tabBar}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.tabContainer}
                        >
                            {['Overview', 'Appointments', 'Medications', 'Notes', 'Activity'].map((tab) => (
                                <TouchableOpacity
                                    key={tab}
                                    style={[styles.tab, activeTab === tab && styles.tabActive]}
                                    onPress={() => setActiveTab(tab)}
                                >
                                    <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>

                    {/* Content Area */}
                    {renderContent()}

                </ScrollView>

                {renderFAB()}
            </SafeAreaView>
        </View>
    );
}

const createStyles = (colors: any) => StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: colors.headerBg,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: colors.textMain,
    },
    iconButton: {
        padding: 8,
        borderRadius: 20,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    profileSection: {
        backgroundColor: colors.card,
        padding: 20,
        marginBottom: 8,
    },
    profileContent: {
        flexDirection: 'row',
        gap: 16,
    },
    avatarContainer: {
        position: 'relative',
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        marginTop: 4,
        borderWidth: 1,
        borderColor: colors.border,
    },
    profileInfo: {
        flex: 1,
    },
    profileHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    name: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.textMain,
        lineHeight: 24,
    },
    demographics: {
        fontSize: 14,
        color: colors.textSub,
        marginTop: 4,
    },
    riskBadge: {
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 12,
    },
    riskText: {
        fontSize: 12,
        fontWeight: '500',
    },
    contactRow: {
        flexDirection: 'row',
        gap: 16,
        marginTop: 12,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    contactText: {
        fontSize: 14,
        color: colors.textSub,
    },
    tabBar: {
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        paddingHorizontal: 8,
    },
    tabContainer: {
        paddingHorizontal: 8,
    },
    tab: {
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
        marginRight: 4,
    },
    tabActive: {
        borderBottomColor: colors.primary,
    },
    tabText: {
        fontSize: 13,
        fontWeight: '500',
        color: colors.textSub,
    },
    tabTextActive: {
        color: colors.primary,
        fontWeight: '600',
    },
    contentArea: {
        padding: 16,
        gap: 16,
    },
    tabContent: {
        padding: 16,
        gap: 12,
    },
    // Overview Styles
    grid: {
        flexDirection: 'row',
        gap: 16,
    },
    statCard: {
        flex: 1,
        backgroundColor: colors.card,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: 'rgba(0,0,0,0.05)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 2,
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.textMain,
    },
    statLabel: {
        fontSize: 10,
        fontWeight: '600',
        color: colors.textSub,
        marginTop: 4,
        letterSpacing: 0.5,
    },
    card: {
        backgroundColor: colors.card,
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: 'rgba(0,0,0,0.05)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textMain,
    },
    linkText: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.primary,
    },
    appointmentRow: {
        flexDirection: 'row',
        gap: 16,
    },
    dateBox: {
        width: 48,
        height: 48,
        backgroundColor: colors.iconBg,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    month: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.primary,
        textTransform: 'uppercase',
    },
    day: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.primary,
        lineHeight: 20,
    },
    appointmentInfo: {
        flex: 1,
    },
    doctorName: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textMain,
    },
    specialty: {
        fontSize: 12,
        color: colors.textSub,
        marginBottom: 4,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    location: {
        fontSize: 12,
        color: colors.textSub,
    },
    updatedText: {
        fontSize: 12,
        color: colors.textSub,
    },
    vitalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 4,
    },
    vitalInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    vitalIcon: {
        width: 32,
        height: 32,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
    },
    vitalName: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textMain,
    },
    vitalLabel: {
        fontSize: 12,
        color: colors.textSub,
    },
    vitalValueContainer: {
        alignItems: 'flex-end',
    },
    vitalValue: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.textMain,
    },
    vitalUnit: {
        fontSize: 12,
        color: colors.textSub,
    },
    separator: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 12,
    },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 80,
        marginTop: 16,
        paddingHorizontal: 8,
    },
    barContainer: {
        alignItems: 'center',
        height: '100%',
        width: 20,
        gap: 4,
    },
    bar: {
        width: '100%',
        borderRadius: 2,
        flex: 1,
        marginTop: 'auto',
    },
    weekDay: {
        fontSize: 10,
        fontWeight: '500',
        color: colors.textSub,
    },
    // Medications Styles
    sectionHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    sectionHeaderTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSub,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    sectionHeaderLink: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.primary,
    },
    medCard: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: 'rgba(0,0,0,0.05)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 2,
    },
    medCardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    medInfo: {
        flexDirection: 'row',
        gap: 12,
    },
    medIconBox: {
        width: 40,
        height: 40,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    medName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textMain,
    },
    medDosage: {
        fontSize: 14,
        color: colors.textSub,
        marginTop: 2,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '500',
    },
    scheduleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    scheduleText: {
        fontSize: 14,
        color: colors.textSub,
    },
    scheduleTime: {
        fontWeight: '600',
        color: colors.textMain,
    },
    medActions: {
        flexDirection: 'row',
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: 12,
        justifyContent: 'flex-end',
    },
    editButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    markTakenButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 16,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.iconBg,
    },
    markTakenText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.primary,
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
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        zIndex: 30,
    },
    fabExtended: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 20,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.primary,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        zIndex: 30,
    },
    fabText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    // Appointments Styles
    appCard: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: 'rgba(0,0,0,0.05)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 2,
    },
    appCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    appInfoLeft: {
        flexDirection: 'row',
        gap: 12,
    },
    appIconBox: {
        width: 40,
        height: 40,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    appName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textMain,
    },
    appDoctor: {
        fontSize: 14,
        color: colors.textSub,
        marginTop: 2,
    },
    appBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
    },
    appBadgeText: {
        fontSize: 12,
        fontWeight: '500',
    },
    appTimeBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: colors.background,
        padding: 8,
        borderRadius: 8,
        marginBottom: 16,
    },
    appTimeText: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textMain,
    },
    dotSeparator: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.textSub,
    },
    appActions: {
        flexDirection: 'row',
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: 12,
    },
    appButtonOutline: {
        flex: 1,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    appButtonPrimary: {
        flex: 1,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: colors.iconBg,
    },
    appButtonTextGray: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textSub,
    },
    appButtonTextBlue: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.primary,
    },
    // Notes Styles
    timelineContainer: {
        position: 'relative',
        paddingLeft: 16,
    },
    timelineLine: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 2,
        backgroundColor: colors.border,
    },
    timelineItem: {
        marginBottom: 24,
        position: 'relative',
    },
    timelineDot: {
        position: 'absolute',
        left: -22,
        top: 16,
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 2,
        zIndex: 10,
    },
    noteCard: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: 'rgba(0,0,0,0.05)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 2,
    },
    pendingBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#FFF7ED', // Keep as is for now or tint
        borderBottomLeftRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 4,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        borderWidth: 1,
        borderColor: '#FFEDD5',
        borderTopWidth: 0,
        borderRightWidth: 0,
    },
    pendingText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#EA580C',
    },
    noteHeader: {
        marginBottom: 12,
    },
    noteUser: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    noteAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    noteInitials: {
        fontSize: 12,
        fontWeight: '700',
    },
    noteAuthor: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textMain,
    },
    noteTime: {
        fontSize: 12,
        color: colors.textSub,
    },
    noteContent: {
        fontSize: 14,
        color: colors.textMain,
        lineHeight: 22,
        marginBottom: 12,
    },
    noteFooter: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: 10,
    },
    noteEditLink: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.primary,
    },
    // Activity Styles
    activityHeader: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    activityHeaderText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.textSub,
        textTransform: 'uppercase',
    },
    activityRow: {
        flexDirection: 'row',
        gap: 16,
        padding: 16,
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    activityIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    activityContent: {
        flex: 1,
    },
    activityTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 2,
    },
    activityTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.textMain,
    },
    activityTime: {
        fontSize: 12,
        color: colors.textSub,
    },
    activityDetail: {
        fontSize: 14,
        color: colors.textSub,
        marginBottom: 8,
    },
    activityMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    activityMetaText: {
        fontSize: 12,
        color: colors.textSub,
    },
});
