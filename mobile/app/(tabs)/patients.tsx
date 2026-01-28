import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, StatusBar, ActivityIndicator, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/store/authStore';
import { useAppTheme } from '../../src/store/themeStore';
import Constants from 'expo-constants';

interface Patient {
    id: string;
    name: string;
    dob?: string;
    contactInfo?: string;
    address?: string;
    assignedToUserId?: string;
    medications?: any[];
    appointments?: any[];
}

export default function PatientsScreen() {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const { token } = useAuthStore();
    const { colors, isDark } = useAppTheme();
    const styles = createStyles(colors);

    const fetchPatients = useCallback(async (query: string = '') => {
        setLoading(true);
        try {
            const debuggerHost = Constants.expoConfig?.hostUri;
            const localhost = debuggerHost?.split(':').shift();
            const API_URL = localhost
                ? `http://${localhost}:3000`
                : Platform.OS === 'android'
                    ? 'http://10.0.2.2:3000'
                    : 'http://localhost:3000';

            const url = query
                ? `${API_URL}/patients?query=${encodeURIComponent(query)}`
                : `${API_URL}/patients`;

            const response = await fetch(url, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (response.ok) {
                const data = await response.json();
                setPatients(data);
            } else {
                console.error('Failed to fetch patients', response.status);
                Alert.alert('Error', 'Failed to fetch patients');
            }
        } catch (error) {
            console.error('Error fetching patients:', error);
            Alert.alert('Error', 'Could not connect to server');
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        fetchPatients();
    }, [fetchPatients]);

    const handleSearch = (text: string) => {
        setSearchQuery(text);
        const timeoutId = setTimeout(() => {
            fetchPatients(text);
        }, 500);
        return () => clearTimeout(timeoutId);
    };

    const getAge = (dobString?: string) => {
        if (!dobString) return 'N/A';
        const dob = new Date(dobString);
        const diff_ms = Date.now() - dob.getTime();
        const age_dt = new Date(diff_ms);
        return Math.abs(age_dt.getUTCFullYear() - 1970) + 'y';
    };

    const formatDate = (dobString?: string) => {
        if (!dobString) return '';
        return new Date(dobString).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    };

    return (
        <View style={styles.mainContainer}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <SafeAreaView style={styles.safeArea} edges={['top']}>
                {/* Sticky Header */}
                <View style={styles.headerContainer}>
                    <View style={styles.titleRow}>
                        <Text style={styles.screenTitle}>Patients</Text>
                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={() => router.push('/patient/create')}
                        >
                            <MaterialIcons name="add-circle" size={32} color={colors.primary} />
                        </TouchableOpacity>
                    </View>

                    {/* Search Bar */}
                    <View style={styles.searchContainer}>
                        <View style={styles.searchBar}>
                            <MaterialIcons name="search" size={24} color={colors.textSub} />
                            <TextInput
                                placeholder="Search name"
                                placeholderTextColor={colors.textSub}
                                style={styles.searchInput}
                                value={searchQuery}
                                onChangeText={handleSearch}
                            />
                        </View>
                    </View>

                    {/* Filters */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.filterContainer}
                    >
                        <TouchableOpacity style={styles.filterButtonActive}>
                            <MaterialIcons name="filter-list" size={20} color={colors.primary} />
                            <Text style={styles.filterTextActive}>All</Text>
                            <MaterialIcons name="arrow-drop-down" size={18} color={colors.textSub} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.filterButton}>
                            <MaterialIcons name="sort-by-alpha" size={20} color={colors.primary} />
                            <Text style={styles.filterText}>Name A-Z</Text>
                            <MaterialIcons name="arrow-drop-down" size={18} color={colors.textSub} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.filterButtonSimple}>
                            <Text style={styles.filterTextSimple}>Recent</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>

                {/* Patient List */}
                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={colors.primary} />
                    </View>
                ) : (
                    <ScrollView contentContainerStyle={styles.listContent}>
                        {patients.length === 0 ? (
                            <View style={styles.emptyContainer}>
                                <Text style={styles.emptyText}>No patients found</Text>
                            </View>
                        ) : (
                            patients.map((patient) => (
                                <TouchableOpacity
                                    key={patient.id}
                                    style={styles.patientCard}
                                    onPress={() => router.push(`/patient/${patient.id}` as any)}
                                >
                                    <View style={styles.cardHeader}>
                                        <View style={styles.avatarInitials}>
                                            <Text style={styles.initialsText}>{getInitials(patient.name)}</Text>
                                        </View>
                                        <View style={styles.patientInfo}>
                                            <View style={styles.nameRow}>
                                                <Text style={styles.patientName}>{patient.name}</Text>
                                                <MaterialIcons name="chevron-right" size={24} color={colors.border} />
                                            </View>
                                            <Text style={styles.patientDetails}>
                                                {formatDate(patient.dob)} • {getAge(patient.dob)}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={styles.tagsRow}>
                                        <View style={styles.tag}>
                                            <Text style={styles.tagText}>Stable</Text>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            ))
                        )}
                    </ScrollView>
                )}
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
    headerContainer: {
        paddingHorizontal: 20,
        backgroundColor: colors.background,
        paddingBottom: 4,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        marginTop: 12,
    },
    screenTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: colors.textMain,
        letterSpacing: -0.5,
    },
    addButton: {
        padding: 4,
    },
    searchContainer: {
        marginBottom: 12,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 48,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        marginLeft: 12,
        fontSize: 16,
        color: colors.textMain,
    },
    filterContainer: {
        gap: 12,
        paddingBottom: 16,
    },
    filterButtonActive: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    filterTextActive: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textMain,
        marginHorizontal: 4,
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    filterText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textMain,
        marginHorizontal: 4,
    },
    filterButtonSimple: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    filterTextSimple: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textSub,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
        gap: 12,
    },
    patientCard: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarInitials: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.iconBg,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    initialsText: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.primary,
    },
    patientInfo: {
        flex: 1,
        marginLeft: 16,
        justifyContent: 'center',
    },
    nameRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    patientName: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.textMain,
    },
    patientDetails: {
        fontSize: 14,
        color: colors.textSub,
        fontWeight: '500',
        marginTop: 2,
    },
    tagsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 12,
        marginLeft: 76,
    },
    tag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        borderWidth: 1,
        backgroundColor: colors.background,
        borderColor: colors.border,
    },
    tagText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.textSub,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        padding: 24,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: colors.textSub,
        fontWeight: '500',
    }
});
