import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '../../src/store/authStore';
import { useRouter } from 'expo-router';
import { useAppTheme, useThemeStore } from '../../src/store/themeStore';

export default function ProfileScreen() {
    const { user, logout } = useAuthStore();
    const router = useRouter();
    const { colors, mode } = useAppTheme();
    const { setMode } = useThemeStore();

    const styles = createStyles(colors);

    const handleLogout = () => {
        Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Sign Out',
                style: 'destructive',
                onPress: () => {
                    logout();
                    router.replace('/login');
                }
            }
        ]);
    };

    const SectionHeader = ({ title }: { title: string }) => (
        <Text style={styles.sectionHeader}>{title}</Text>
    );

    const MenuRow = ({
        icon,
        iconColor,
        label,
        subLabel,
        onPress,
        rightElement,
        isLast
    }: {
        icon?: keyof typeof MaterialIcons.glyphMap;
        iconColor?: string;
        label: string;
        subLabel?: string;
        onPress?: () => void;
        rightElement?: React.ReactNode;
        isLast?: boolean;
    }) => (
        <TouchableOpacity
            style={[styles.menuRow, !isLast && styles.menuRowBorder]}
            onPress={onPress}
            activeOpacity={0.7}
            disabled={!onPress}
        >
            <View style={styles.menuRowLeft}>
                {icon && (
                    <View style={[styles.iconContainer, { backgroundColor: iconColor || colors.textSub }]}>
                        <MaterialIcons name={icon} size={18} color="#FFF" />
                    </View>
                )}
                <View>
                    <Text style={styles.menuLabel}>{label}</Text>
                    {subLabel && <Text style={styles.menuSubLabel}>{subLabel}</Text>}
                </View>
            </View>
            <View style={styles.menuRowRight}>
                {rightElement || <MaterialIcons name="chevron-right" size={22} color={colors.textSub} />}
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <View style={{ width: 40 }} />
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Account Section */}
                <View style={styles.section}>
                    <SectionHeader title="Account" />
                    <View style={styles.card}>
                        {/* User Profile Row */}
                        <TouchableOpacity
                            style={[styles.menuRow, styles.userRow, styles.menuRowBorder]}
                            activeOpacity={0.8}
                            onPress={() => router.push('/profile-view')}
                        >
                            <View style={styles.avatarContainer}>
                                <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
                            </View>
                            <View style={styles.userInfo}>
                                <Text style={styles.userName} numberOfLines={1}>{user?.name || 'User'}</Text>
                                <Text style={styles.userEmail} numberOfLines={1}>{user?.email || 'email@example.com'}</Text>
                            </View>
                            <MaterialIcons name="chevron-right" size={22} color={colors.textSub} />
                        </TouchableOpacity>

                        {/* Change Password */}
                        <MenuRow
                            icon="lock"
                            iconColor={colors.primary}
                            label="Change Password"
                            isLast
                            onPress={() => router.push('/change-password')}
                        />
                    </View>
                </View>

                {/* Preferences Section */}
                <View style={styles.section}>
                    <SectionHeader title="Preferences" />
                    <View style={styles.card}>
                        {/* Theme Segment Control */}
                        <View style={[styles.menuRow, styles.themeRow, styles.menuRowBorder]}>
                            <View style={styles.menuRowLeft}>
                                <View style={[styles.iconContainer, { backgroundColor: '#A855F7' }]}>
                                    <MaterialIcons name="dark-mode" size={18} color="#FFF" />
                                </View>
                                <Text style={styles.menuLabel}>Theme</Text>
                            </View>

                            {/* Segment Mockup */}
                            <View style={styles.segmentContainer}>
                                {['light', 'dark', 'system'].map((t) => (
                                    <TouchableOpacity
                                        key={t}
                                        style={[styles.segmentBtn, mode === t && styles.segmentBtnActive]}
                                        onPress={() => setMode(t as any)}
                                    >
                                        <Text style={[styles.segmentText, mode === t && styles.segmentTextActive]}>
                                            {t.charAt(0).toUpperCase() + t.slice(1)}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </View>
                </View>

                {/* Privacy Section */}
                <View style={styles.section}>
                    <SectionHeader title="Privacy" />
                    <View style={styles.card}>
                        <MenuRow
                            icon="security"
                            iconColor={colors.textSub}
                            label="Privacy Policy"
                            isLast
                            onPress={() => { }}
                        />
                    </View>
                </View>

                {/* About & Help */}
                <View style={styles.section}>
                    <SectionHeader title="About & Help" />
                    <View style={styles.card}>
                        <MenuRow
                            icon="help"
                            iconColor="#F97316" // orange-500
                            label="Help Center"
                            onPress={() => router.push('/help-center')}
                        />
                        <MenuRow
                            icon="info"
                            iconColor="#14B8A6" // teal-500
                            label="Version"
                            rightElement={<Text style={styles.versionText}>2.4.1 (Build 204)</Text>}
                            isLast
                        />
                    </View>
                </View>

                {/* Sign Out */}
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.signOutBtn} onPress={handleLogout}>
                        <Text style={styles.signOutText}>Sign Out</Text>
                        <MaterialIcons name="logout" size={20} color={colors.danger} />
                    </TouchableOpacity>
                    <Text style={styles.copyright}>CommunityCare Inc. © 2026</Text>
                </View>

                <View style={{ height: 40 }} />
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
        paddingHorizontal: 16,
        backgroundColor: colors.headerBg,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: colors.textMain,
    },
    scrollContent: {
        paddingTop: 16,
        paddingBottom: 40,
    },
    section: {
        marginBottom: 24,
    },
    sectionHeader: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.textSub,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginLeft: 16,
        marginBottom: 8,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 12,
        marginHorizontal: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
        borderColor: colors.border,
    },
    menuRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        backgroundColor: colors.surface,
    },
    menuRowBorder: {
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    userRow: {
        paddingVertical: 16,
    },
    menuRowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    menuRowRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 28,
        height: 28,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.textMain,
    },
    menuSubLabel: {
        fontSize: 13,
        color: colors.textSub,
    },

    // User Info Styles
    avatarContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.iconBg,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    avatarText: {
        fontSize: 24,
        fontWeight: '600',
        color: colors.textSub,
    },
    userInfo: {
        marginLeft: 4,
        flex: 1,
        marginRight: 8,
    },
    userName: {
        fontSize: 17,
        fontWeight: '600',
        color: colors.textMain,
        marginBottom: 2,
    },
    userEmail: {
        fontSize: 14,
        color: colors.textSub,
    },

    // Segment Control
    themeRow: {
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: 12,
    },
    segmentContainer: {
        flexDirection: 'row',
        backgroundColor: colors.iconBg,
        borderRadius: 8,
        padding: 4,
        marginTop: 6,
        borderWidth: 1,
        borderColor: colors.border,
    },
    segmentBtn: {
        flex: 1,
        paddingVertical: 6,
        alignItems: 'center',
        borderRadius: 6,
    },
    segmentBtnActive: {
        backgroundColor: colors.surface,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
        elevation: 1,
    },
    segmentText: {
        fontSize: 13,
        fontWeight: '500',
        color: colors.textSub,
    },
    segmentTextActive: {
        color: colors.textMain,
        fontWeight: '600',
    },

    versionText: {
        fontSize: 16,
        color: colors.textSub,
    },

    footer: {
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    signOutBtn: {
        backgroundColor: colors.surface,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderRadius: 12,
        gap: 8,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    signOutText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.danger,
    },
    copyright: {
        textAlign: 'center',
        fontSize: 12,
        color: colors.textSub,
        marginTop: 16,
    },
});
