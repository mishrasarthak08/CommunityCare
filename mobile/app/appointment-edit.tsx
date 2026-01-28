import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch, Platform, Modal, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useAppTheme } from '../src/store/themeStore';
import { useAuthStore } from '../src/store/authStore';
import Constants from 'expo-constants';

export default function AppointmentEditScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { colors, isDark } = useAppTheme();
    const styles = createStyles(colors);
    const { token } = useAuthStore();

    // Form State
    const [title, setTitle] = useState('Diabetes Follow-up');
    const [location, setLocation] = useState('Virtual Consultation');
    const [notes, setNotes] = useState('');

    // Patient Selection State
    const [patients, setPatients] = useState<any[]>([]);
    const [selectedPatient, setSelectedPatient] = useState<any>(null);
    const [isPatientModalVisible, setIsPatientModalVisible] = useState(false);
    const [isLoadingPatients, setIsLoadingPatients] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Date/Time State
    const [date, setDate] = useState(new Date());
    const [mode, setMode] = useState<'date' | 'time'>('date');
    const [show, setShow] = useState(false);

    // Fetch Patients
    const fetchPatients = async (query: string = '') => {
        setIsLoadingPatients(true);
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
                console.error('Failed to fetch patients');
            }
        } catch (error) {
            console.error('Error fetching patients:', error);
        } finally {
            setIsLoadingPatients(false);
        }
    };

    useEffect(() => {
        fetchPatients();
    }, []);

    const handleSearch = (text: string) => {
        setSearchQuery(text);
        const timeoutId = setTimeout(() => {
            fetchPatients(text);
        }, 500);
        return () => clearTimeout(timeoutId);
    };

    const onChange = (event: any, selectedDate?: Date) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
    };

    const showMode = (currentMode: 'date' | 'time') => {
        setShow(true);
        setMode(currentMode);
    };

    const formattedDate = date.toLocaleDateString('en-CA'); // YYYY-MM-DD
    const formattedTime = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); // HH:MM

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <MaterialIcons name="arrow-back-ios-new" size={24} color={colors.textMain} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Edit Appointment</Text>
                <TouchableOpacity onPress={() => router.back()} style={styles.saveBtn}>
                    <Text style={styles.saveText}>Save</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Patient Header - Check if we have a selected patient or params, otherwise allow selection */}
                <TouchableOpacity
                    style={styles.patientHeader}
                    onPress={() => setIsPatientModalVisible(true)}
                >
                    <View style={styles.avatar}>
                        {selectedPatient ? (
                            <Text style={{ fontSize: 14, fontWeight: '700', color: colors.primary }}>
                                {getInitials(selectedPatient.name)}
                            </Text>
                        ) : (
                            <MaterialIcons name="person-add" size={20} color={colors.textSub} />
                        )}
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.patientLabel}>Patient</Text>
                        <Text style={[styles.patientName, !selectedPatient && { color: colors.textSub, fontWeight: 'normal' }]}>
                            {selectedPatient ? selectedPatient.name : 'Select Patient'}
                        </Text>
                    </View>
                    <MaterialIcons name="chevron-right" size={24} color={colors.textSub} />
                </TouchableOpacity>

                {/* Form */}
                <View style={styles.form}>

                    {/* Title Input */}
                    <View style={styles.card}>
                        <Text style={styles.label}>TITLE</Text>
                        <TextInput
                            style={styles.titleInput}
                            value={title}
                            onChangeText={setTitle}
                            placeholderTextColor={colors.textSub}
                        />
                    </View>

                    {/* Date/Time Grid */}
                    <View style={styles.grid}>
                        <View style={styles.card}>
                            <Text style={styles.label}>DATE</Text>
                            <TouchableOpacity style={styles.rowBtn} onPress={() => showMode('date')}>
                                <MaterialIcons name="calendar-today" size={20} color={colors.primary} />
                                <Text style={styles.valueText}>{formattedDate}</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.card}>
                            <Text style={styles.label}>TIME</Text>
                            <TouchableOpacity style={styles.rowBtn} onPress={() => showMode('time')}>
                                <MaterialIcons name="schedule" size={20} color={colors.primary} />
                                <Text style={styles.valueText}>{formattedTime}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Location */}
                    <View style={styles.card}>
                        <Text style={styles.label}>LOCATION</Text>
                        <View style={styles.rowBtn}>
                            <View style={[styles.iconBox, { backgroundColor: colors.iconBg }]}>
                                <MaterialIcons name="videocam" size={18} color={colors.primary} />
                            </View>
                            <TextInput
                                style={styles.input}
                                value={location}
                                onChangeText={setLocation}
                                placeholderTextColor={colors.textSub}
                            />
                        </View>
                    </View>

                    {/* Notes */}
                    <View style={styles.card}>
                        <Text style={styles.label}>NOTES</Text>
                        <TextInput
                            style={styles.textArea}
                            value={notes}
                            onChangeText={setNotes}
                            placeholder="Add clinical notes or patient instructions..."
                            placeholderTextColor={colors.textSub}
                            multiline
                            textAlignVertical="top"
                        />
                    </View>

                </View>

                {/* DateTime Picker Modal */}
                {show && (
                    <DateTimePicker
                        testID="dateTimePicker"
                        value={date}
                        mode={mode}
                        is24Hour={true}
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={onChange}
                        themeVariant={isDark ? 'dark' : 'light'}
                    />
                )}

            </ScrollView>

            {/* Patient Selection Modal */}
            <Modal
                visible={isPatientModalVisible}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={() => setIsPatientModalVisible(false)}
            >
                <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Select Patient</Text>
                        <TouchableOpacity onPress={() => setIsPatientModalVisible(false)}>
                            <MaterialIcons name="close" size={24} color={colors.textMain} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.searchContainer}>
                        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
                            <MaterialIcons name="search" size={20} color={colors.textSub} style={{ marginRight: 8 }} />
                            <TextInput
                                style={{ flex: 1, color: colors.textMain, height: '100%' }}
                                placeholder="Search patients..."
                                placeholderTextColor={colors.textSub}
                                value={searchQuery}
                                onChangeText={handleSearch}
                            />
                        </View>
                    </View>

                    {isLoadingPatients ? (
                        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 20 }} />
                    ) : (
                        <FlatList
                            data={patients}
                            keyExtractor={(item) => item.id}
                            contentContainerStyle={{ padding: 16 }}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[styles.patientItem, { backgroundColor: colors.card, borderColor: colors.border }]}
                                    onPress={() => {
                                        setSelectedPatient(item);
                                        setIsPatientModalVisible(false);
                                    }}
                                >
                                    <View style={[styles.avatar, { marginRight: 12 }]}>
                                        <Text style={{ fontSize: 14, fontWeight: '700', color: colors.primary }}>
                                            {getInitials(item.name)}
                                        </Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontSize: 16, fontWeight: '600', color: colors.textMain }}>{item.name}</Text>
                                        <Text style={{ fontSize: 13, color: colors.textSub }}>{item.contactInfo || 'No contact info'}</Text>
                                    </View>
                                    {selectedPatient?.id === item.id && (
                                        <MaterialIcons name="check" size={24} color={colors.primary} style={{ marginLeft: 'auto' }} />
                                    )}
                                </TouchableOpacity>
                            )}
                        />
                    )}
                </View>
            </Modal>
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
        alignItems: 'flex-start',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: colors.textMain,
    },
    saveBtn: {
        width: 56,
        height: 44,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    saveText: {
        color: colors.primary,
        fontSize: 17,
        fontWeight: 'bold',
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 40,
    },

    // Patient Header
    patientHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
        paddingHorizontal: 4,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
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
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.textMain,
    },

    // Form
    form: {
        gap: 20,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: 'rgba(0,0,0,0.03)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 20,
    },
    label: {
        fontSize: 12,
        fontWeight: 'bold',
        color: colors.textSub,
        textTransform: 'uppercase',
        marginBottom: 8,
        letterSpacing: 0.5,
    },
    titleInput: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textMain,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        paddingVertical: 8,
    },
    input: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textMain,
        flex: 1,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        paddingVertical: 8,
    },
    textArea: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textMain,
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 12,
        height: 100,
    },

    // Grid
    grid: {
        flexDirection: 'row',
        gap: 16,
    },
    rowBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    valueText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textMain,
    },
    iconBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Toggle
    toggleCard: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: 'rgba(0,0,0,0.03)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 20,
    },
    toggleTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.textMain,
    },
    toggleSub: {
        fontSize: 12,
        color: colors.textSub,
        marginTop: 2,
    },
    // Patient Modal
    modalContainer: {
        flex: 1,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.1)',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textMain,
    },
    searchContainer: {
        padding: 16,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        borderRadius: 12,
        paddingHorizontal: 12,
        borderWidth: 1,
    },
    patientItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 12,
    },
});
