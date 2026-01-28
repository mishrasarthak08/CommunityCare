import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '../src/store/authStore';
import { useAppTheme } from '../src/store/themeStore';

export default function ProfileViewScreen() {
    const router = useRouter();
    const { user } = useAuthStore();
    const { colors } = useAppTheme();
    const styles = createStyles(colors);

    const DetailRow = ({ label, value, isLink = false, isLast = false }: { label: string, value: string, isLink?: boolean, isLast?: boolean }) => (
        <View style={[styles.detailRow, !isLast && styles.detailRowBorder]}>
            <Text style={styles.detailLabel}>{label}</Text>
            <Text style={[styles.detailValue, isLink && styles.linkText]} numberOfLines={1}>{value}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <View style={styles.backBtnContainer}>
                        <MaterialIcons name="chevron-left" size={30} color={colors.primary} />
                        <Text style={styles.backText}>Back</Text>
                    </View>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Profile</Text>
                <View style={{ width: 60 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <View style={styles.avatarWrapper}>
                        <View style={styles.avatarContainer}>
                            <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
                        </View>
                        <TouchableOpacity style={styles.editBadge}>
                            <MaterialIcons name="edit" size={16} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.heroName}>{user?.name || 'User Name'}</Text>
                    <Text style={styles.heroRole}>Senior Clinician</Text>
                </View>

                {/* Details Card */}
                <View style={styles.section}>
                    <View style={styles.card}>
                        <DetailRow label="Email" value={user?.email || 'email@example.com'} />
                        <DetailRow label="Employee ID" value="CC-8902" />
                        <DetailRow label="Department" value="Internal Medicine" />
                        <DetailRow label="Joined Date" value="January 2023" isLast />
                    </View>
                </View>

                {/* Personal Info */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Personal Info</Text>
                    <View style={styles.card}>
                        <DetailRow label="Phone Number" value="+1 (555) 012-3456" isLink isLast />
                    </View>
                </View>

                {/* Footer Action */}
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.editButton}>
                        <Text style={styles.editButtonText}>Edit Profile</Text>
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
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
        backgroundColor: colors.headerBg,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    backButton: {
        width: 80,
    },
    backBtnContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backText: {
        fontSize: 17,
        color: colors.primary,
        marginLeft: -4,
        fontWeight: '500',
        paddingBottom: 2
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: colors.textMain,
    },
    scrollContent: {
        paddingTop: 20,
        paddingBottom: 40,
    },

    // Hero
    heroSection: {
        alignItems: 'center',
        marginBottom: 32,
        paddingHorizontal: 16,
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: 16,
    },
    avatarContainer: {
        width: 112,
        height: 112,
        borderRadius: 56,
        backgroundColor: colors.iconBg,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: colors.card,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    avatarText: {
        fontSize: 48,
        fontWeight: '600',
        color: colors.textSub,
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: colors.background,
    },
    heroName: {
        fontSize: 22,
        fontWeight: '700',
        color: colors.textMain,
        marginBottom: 4,
    },
    heroRole: {
        fontSize: 15,
        fontWeight: '500',
        color: colors.textSub,
    },

    section: {
        paddingHorizontal: 16,
        marginBottom: 24,
    },
    sectionHeader: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.textSub,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
        marginLeft: 16,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
        borderColor: colors.border,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        backgroundColor: colors.card,
    },
    detailRowBorder: {
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    detailLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.textMain,
    },
    detailValue: {
        fontSize: 16,
        color: colors.textSub,
        textAlign: 'right',
        flex: 1,
        marginLeft: 16,
    },
    linkText: {
        color: colors.primary,
    },

    footer: {
        paddingHorizontal: 16,
        marginTop: 8,
    },
    editButton: {
        backgroundColor: colors.primary,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    editButtonText: {
        color: '#FFF',
        fontSize: 17,
        fontWeight: '600',
    }
});
