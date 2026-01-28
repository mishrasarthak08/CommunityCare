import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert, Modal, FlatList, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '../../src/store/authStore';
import { useAppTheme } from '../../src/store/themeStore';
import Constants from 'expo-constants';

export default function CreateMedicationScreen() {
    const router = useRouter();
    const { token } = useAuthStore();
    const { colors, isDark } = useAppTheme();
    const styles = createStyles(colors);
    const [loading, setLoading] = useState(false);

    // Form State
    const [medicationName, setMedicationName] = useState('');
    const [dosage, setDosage] = useState('');
    const [frequency, setFrequency] = useState('');
    const [notes, setNotes] = useState('');

    // Patient Selection State
    const [patients, setPatients] = useState<any[]>([]);
    const [selectedPatient, setSelectedPatient] = useState<any>(null);
    const [isPatientModalVisible, setIsPatientModalVisible] = useState(false);
    const [isLoadingPatients, setIsLoadingPatients] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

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

    const handleCreate = async () => {
        if (!selectedPatient) {
            Alert.alert('Error', 'Please select a patient');
            return;
        }
        if (!medicationName.trim()) {
            Alert.alert('Error', 'Medication Name is required');
            return;
        }
        if (!dosage.trim()) {
            Alert.alert('Error', 'Dosage is required');
            return;
        }

        setLoading(true);
        try {
            const debuggerHost = Constants.expoConfig?.hostUri;
            const localhost = debuggerHost?.split(':').shift();
            const API_URL = localhost
                ? `http://${localhost}:3000`
                : Platform.OS === 'android'
                    ? 'http://10.0.2.2:3000'
                    : 'http://localhost:3000';

            // Schedule is stored as JSON, for now we just put the frequency string in an array or object
            // Adjust based on your backend expectations. The schema says Json.
            const scheduleData = { frequency, notes };

            const response = await fetch(`${API_URL}/medications`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    name: medicationName,
                    dosage,
                    schedule: scheduleData,
                    patientId: selectedPatient.id,
                    inventory: 0, // Default
                }),
            });

            if (response.ok) {
                Alert.alert('Success', 'Medication prescribed successfully', [
                    { text: 'OK', onPress: () => router.back() }
                ]);
            } else {
                console.error('Failed to create medication', response.status);
                Alert.alert('Error', 'Failed to create medication');
            }
        } catch (error) {
            console.error('Error creating medication:', error);
            Alert.alert('Error', 'Could not connect to server');
        } finally {
            setLoading(false);
        }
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
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <MaterialIcons name="arrow-back-ios-new" size={24} color={colors.textMain} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Medication</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Patient Selection */}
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
                        <Text style={styles.patientLabel}>PATIENT</Text>
                        <Text style={[styles.patientName, !selectedPatient && { color: colors.textSub, fontWeight: 'normal' }]}>
                            {selectedPatient ? selectedPatient.name : 'Select Patient'}
                        </Text>
                    </View>
                    <MaterialIcons name="chevron-right" size={24} color={colors.textSub} />
                </TouchableOpacity>

                <View style={styles.form}>
                    {/* Medication Name */}
                    <View style={styles.card}>
                        <Text style={styles.label}>MEDICATION NAME</Text>
                        <TextInput
                            style={styles.input}
                            value={medicationName}
                            onChangeText={setMedicationName}
                            placeholder="e.g. Metformin"
                            placeholderTextColor={colors.textSub}
                        />
                    </View>

                    {/* Dosage */}
                    <View style={styles.card}>
                        <Text style={styles.label}>DOSAGE</Text>
                        <TextInput
                            style={styles.input}
                            value={dosage}
                            onChangeText={setDosage}
                            placeholder="e.g. 500 mg"
                            placeholderTextColor={colors.textSub}
                        />
                    </View>

                    {/* Frequency */}
                    <View style={styles.card}>
                        <Text style={styles.label}>FREQUENCY</Text>
                        <TextInput
                            style={styles.input}
                            value={frequency}
                            onChangeText={setFrequency}
                            placeholder="e.g. Twice daily with food"
                            placeholderTextColor={colors.textSub}
                        />
                    </View>

                    {/* Notes */}
                    <View style={styles.card}>
                        <Text style={styles.label}>NOTES</Text>
                        <TextInput
                            style={styles.textArea}
                            value={notes}
                            onChangeText={setNotes}
                            placeholder="Additional instructions..."
                            placeholderTextColor={colors.textSub}
                            multiline
                            textAlignVertical="top"
                        />
                    </View>

                </View>

                {/* Submit Button */}
                <TouchableOpacity
                    style={styles.submitBtn}
                    onPress={handleCreate}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.submitBtnText}>Prescribe Medication</Text>
                    )}
                </TouchableOpacity>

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
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textMain,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 40,
    },
    // Patient Header/Selector
    patientHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 24,
        padding: 16,
        backgroundColor: colors.card,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.iconBg,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    patientLabel: {
        fontSize: 10,
        fontWeight: 'bold',
        color: colors.textSub,
        marginBottom: 2,
        letterSpacing: 0.5,
    },
    patientName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.textMain,
    },
    form: {
        gap: 20,
        marginBottom: 32,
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
        elevation: 2,
    },
    label: {
        fontSize: 12,
        fontWeight: 'bold',
        color: colors.textSub,
        textTransform: 'uppercase',
        marginBottom: 8,
        letterSpacing: 0.5,
    },
    input: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textMain,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        paddingVertical: 8,
    },
    textArea: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textMain,
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 12,
        height: 80,
    },
    submitBtn: {
        backgroundColor: colors.primary,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 4,
    },
    submitBtnText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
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
