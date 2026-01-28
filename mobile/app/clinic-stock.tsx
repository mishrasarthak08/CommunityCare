import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, StatusBar, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '../src/store/themeStore';

export default function ClinicStockScreen() {
    const router = useRouter();
    const { colors, isDark } = useAppTheme();
    const styles = createStyles(colors, isDark);

    // Mock Data based on HTML
    const [lisinoprilQty, setLisinoprilQty] = useState(200);

    return (
        <View style={styles.container}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <SafeAreaView style={styles.safeArea} edges={['top']}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <MaterialIcons name="arrow-back" size={24} color={colors.textMain} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Clinic Stock</Text>
                    <View style={styles.headerRight}>
                        <TouchableOpacity style={styles.iconButton}>
                            <MaterialIcons name="qr-code-scanner" size={20} color={colors.primary} />
                        </TouchableOpacity>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>AD</Text>
                        </View>
                    </View>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <View style={styles.searchBar}>
                        <MaterialIcons name="search" size={20} color={colors.textSub} style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search medication or SKU"
                            placeholderTextColor={colors.textSub}
                        />
                    </View>
                </View>

                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    {/* Action Required Section */}
                    <View style={styles.sectionHeader}>
                        <View style={styles.redDot} />
                        <Text style={styles.sectionTitle}>ACTION REQUIRED</Text>
                    </View>

                    {/* Insulin Card */}
                    <View style={styles.card}>
                        <View style={styles.redStripe} />
                        <View style={styles.cardContent}>
                            <View style={styles.cardTop}>
                                <View>
                                    <Text style={styles.medName}>Insulin Glargine</Text>
                                    <View style={styles.skuRow}>
                                        <View style={styles.badge}>
                                            <Text style={styles.badgeText}>Vial</Text>
                                        </View>
                                        <Text style={styles.skuText}>SKU: 88291</Text>
                                    </View>
                                </View>
                                <View style={styles.lowStockBadge}>
                                    <Text style={styles.lowStockText}>Low Stock</Text>
                                </View>
                            </View>

                            <View style={styles.cardBottom}>
                                <View>
                                    <Text style={styles.qtyLabel}>QUANTITY</Text>
                                    <Text style={styles.qtyValue}>12</Text>
                                </View>
                                <View style={styles.syncChip}>
                                    <MaterialIcons name="sync" size={16} color={colors.primary} />
                                    <Text style={styles.syncText}>Syncing...</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Inventory Section */}
                    <View style={[styles.sectionHeader, { marginTop: 24 }]}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <View style={styles.blueDot} />
                            <Text style={styles.sectionTitle}>INVENTORY</Text>
                        </View>
                        <TouchableOpacity style={styles.filterButton}>
                            <Text style={styles.filterText}>Filter</Text>
                            <MaterialIcons name="filter-list" size={14} color={colors.primary} />
                        </TouchableOpacity>
                    </View>

                    {/* Metformin Card */}
                    <View style={styles.card}>
                        <View style={styles.blueStripe} />
                        <View style={styles.cardContent}>
                            <View style={styles.cardTop}>
                                <View>
                                    <Text style={styles.medName}>Metformin 500mg</Text>
                                    <View style={styles.skuRow}>
                                        <View style={styles.badge}>
                                            <Text style={styles.badgeText}>Tablet</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.cardBottom}>
                                <View>
                                    <Text style={styles.qtyLabel}>QUANTITY</Text>
                                    <Text style={styles.qtyValue}>450</Text>
                                </View>
                                <View style={styles.syncChip}>
                                    <MaterialIcons name="sync" size={16} color={colors.primary} />
                                    <Text style={styles.syncText}>Syncing...</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Lisinopril Card */}
                    <View style={styles.card}>
                        <View style={[styles.blueStripe, { opacity: 0.4 }]} />
                        <View style={styles.cardContent}>
                            <View style={styles.cardTop}>
                                <View>
                                    <Text style={styles.medName}>Lisinopril 10mg</Text>
                                    <View style={styles.skuRow}>
                                        <View style={styles.badge}>
                                            <Text style={styles.badgeText}>Tablet</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.cardBottom}>
                                <View>
                                    <Text style={styles.qtyLabel}>QUANTITY</Text>
                                    <Text style={styles.qtyValue}>{lisinoprilQty}</Text>
                                </View>
                                <View style={styles.stepper}>
                                    <TouchableOpacity
                                        style={styles.stepBtn}
                                        onPress={() => setLisinoprilQty(q => Math.max(0, q - 1))}
                                    >
                                        <MaterialIcons name="remove" size={18} color={colors.textSub} />
                                    </TouchableOpacity>
                                    <Text style={styles.stepValue}>{lisinoprilQty}</Text>
                                    <TouchableOpacity
                                        style={styles.stepBtnPrimary}
                                        onPress={() => setLisinoprilQty(q => q + 1)}
                                    >
                                        <MaterialIcons name="add" size={18} color="#FFFFFF" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </View>

                    <View style={{ height: 40 }} />
                </ScrollView>

            </SafeAreaView>
        </View>
    );
}

const createStyles = (colors: any, isDark: boolean) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: colors.background,
    },
    backButton: {
        padding: 8,
        marginLeft: -8,
        marginRight: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: colors.textMain,
        flex: 1, // Ensures title takes remaining space
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.card,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: isDark ? 'rgba(21, 109, 172, 0.2)' : '#E0F2FE', // Primary/10
        borderWidth: 1,
        borderColor: isDark ? 'rgba(21, 109, 172, 0.4)' : '#BAE6FD',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.primary,
    },
    searchContainer: {
        paddingHorizontal: 20,
        paddingBottom: 16,
        backgroundColor: colors.background,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        height: 48,
        paddingHorizontal: 12,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: colors.textMain,
        height: '100%',
    },
    content: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    redDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#EF4444',
        marginRight: 8,
    },
    blueDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.primary,
        marginRight: 8,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.textSub,
        letterSpacing: 0.5,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: 'rgba(0, 0, 0, 0.05)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 20,
        elevation: 2,
        overflow: 'hidden',
        position: 'relative',
    },
    redStripe: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 6,
        backgroundColor: '#EF4444',
    },
    blueStripe: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 6,
        backgroundColor: colors.primary,
    },
    cardContent: {
        padding: 16,
        paddingLeft: 22, // Space for stripe
    },
    cardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    medName: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.textMain,
        marginBottom: 4,
    },
    skuRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    badge: {
        backgroundColor: isDark ? '#334155' : '#F1F5F9',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.textSub,
    },
    skuText: {
        fontSize: 12,
        color: '#94A3B8',
    },
    lowStockBadge: {
        backgroundColor: isDark ? 'rgba(127, 29, 29, 0.3)' : '#FEF2F2',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: isDark ? 'rgba(239, 68, 68, 0.2)' : '#FEE2E2',
    },
    lowStockText: {
        fontSize: 10,
        fontWeight: '700',
        color: isDark ? '#FCA5A5' : '#DC2626',
        textTransform: 'uppercase',
    },
    cardBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: isDark ? 'rgba(255,255,255,0.05)' : '#F8FAFC',
    },
    qtyLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: '#94A3B8',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    qtyValue: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.textMain,
        fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
    },
    syncChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: isDark ? 'rgba(30, 41, 59, 0.5)' : '#F8FAFC',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
    },
    syncText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.primary,
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    filterText: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.primary,
    },
    stepper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: isDark ? '#1E293B' : '#F1F5F9',
        padding: 4,
        borderRadius: 12,
        gap: 8,
    },
    stepBtn: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: colors.card,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
    },
    stepBtnPrimary: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 2,
    },
    stepValue: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.textMain,
        width: 32,
        textAlign: 'center',
    },
});
