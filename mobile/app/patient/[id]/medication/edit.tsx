import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, Platform, KeyboardAvoidingView, ScrollView, FlatList } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuthStore } from '../../../../src/store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import { MaterialIcons } from '@expo/vector-icons';

type Medication = {
    id: string;
    name: string;
    dosage: string;
    schedule: any;
};

export default function EditMedicationScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { token } = useAuthStore();

    const [medications, setMedications] = useState<Medication[]>([]);
    const [loading, setLoading] = useState(true);

    // Form State
    const [editingMedId, setEditingMedId] = useState<string | null>(null);
    const [name, setName] = useState('');
    const [dosage, setDosage] = useState('');
    const [schedule, setSchedule] = useState(''); // Text input for simple schedule
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchMedications();
    }, [id]);

    const getApiUrl = () => {
        const debuggerHost = Constants.expoConfig?.hostUri;
        const localhost = debuggerHost?.split(':').shift();
        return localhost
            ? `http://${localhost}:3000`
            : Platform.OS === 'android'
                ? 'http://10.0.2.2:3000'
                : 'http://localhost:3000';
    };

    const fetchMedications = async () => {
        try {
            const API_URL = getApiUrl();
            const response = await fetch(`${API_URL}/medications?patientId=${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (response.ok) {
                const data = await response.json();
                setMedications(data);
            }
        } catch (error) {
            console.error('Fetch error:', error);
            Alert.alert('Error', 'Could not fetch medications');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!name || !dosage || !schedule) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }

        setSubmitting(true);
        const API_URL = getApiUrl();

        try {
            const body = {
                name,
                dosage,
                schedule: [schedule], // Sending as array of strings
                patientId: id
            };

            let response;
            if (editingMedId) {
                // Update
                response = await fetch(`${API_URL}/medications/${editingMedId}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                    body: JSON.stringify(body),
                });
            } else {
                // Create
                response = await fetch(`${API_URL}/medications`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                    body: JSON.stringify(body),
                });
            }

            if (response.ok) {
                Alert.alert('Success', `Medication ${editingMedId ? 'updated' : 'added'}`);
                resetForm();
                fetchMedications();
            } else {
                const err = await response.json();
                Alert.alert('Error', err.message || 'Operation failed');
            }
        } catch (error) {
            Alert.alert('Error', 'Network error');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (medId: string) => {
        Alert.alert('Confirm', 'Delete this medication?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        const API_URL = getApiUrl();
                        const response = await fetch(`${API_URL}/medications/${medId}`, {
                            method: 'DELETE',
                            headers: { Authorization: `Bearer ${token}` },
                        });
                        if (response.ok) {
                            fetchMedications();
                        } else {
                            Alert.alert('Error', 'Failed to delete');
                        }
                    } catch (e) {
                        Alert.alert('Error', 'Network error');
                    }
                }
            }
        ]);
    };

    const handleEditPress = (med: Medication) => {
        setEditingMedId(med.id);
        setName(med.name);
        setDosage(med.dosage);
        // Assuming schedule is array of strings or simple value
        const sched = Array.isArray(med.schedule) ? med.schedule.join(', ') : String(med.schedule);
        setSchedule(sched);
    };

    const resetForm = () => {
        setEditingMedId(null);
        setName('');
        setDosage('');
        setSchedule('');
    };

    const renderItem = ({ item }: { item: Medication }) => {
        const schedText = Array.isArray(item.schedule) ? item.schedule.join(', ') : String(item.schedule);
        return (
            <View style={styles.medItemCard}>
                <View style={styles.medItemInfo}>
                    <Text style={styles.medItemName}>{item.name}</Text>
                    <Text style={styles.medItemDetails}>{item.dosage} • {schedText}</Text>
                </View>
                <View style={styles.medItemActions}>
                    <TouchableOpacity onPress={() => handleEditPress(item)} style={styles.actionBtn}>
                        <MaterialIcons name="edit" size={20} color="#64748B" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.actionBtn}>
                        <MaterialIcons name="delete" size={20} color="#EF4444" />
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0a60ff" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
                    {/* Header */}
                    <View style={styles.topNav}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                            <MaterialIcons name="arrow-back" size={20} color="#1A202C" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Manage Medications</Text>
                        <View style={{ width: 40 }} />
                    </View>

                    {/* Existing Medications List */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Current Medications</Text>
                        {medications.length === 0 ? (
                            <Text style={styles.emptyText}>No medications added.</Text>
                        ) : (
                            medications.map(med => <View key={med.id}>{renderItem({ item: med })}</View>)
                        )}
                    </View>

                    {/* Add/Edit Form */}
                    <View style={styles.formContent}>
                        <View style={styles.card}>
                            <View style={styles.cardAccent} />
                            <Text style={styles.formTitle}>{editingMedId ? 'Edit Medication' : 'Add New Medication'}</Text>

                            <View style={styles.form}>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Medication Name</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="e.g. Metformin"
                                        placeholderTextColor="#9CA3AF"
                                        value={name}
                                        onChangeText={setName}
                                    />
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Dosage</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="e.g. 500mg"
                                        placeholderTextColor="#9CA3AF"
                                        value={dosage}
                                        onChangeText={setDosage}
                                    />
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Schedule</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="e.g. 08:00, 20:00"
                                        placeholderTextColor="#9CA3AF"
                                        value={schedule}
                                        onChangeText={setSchedule}
                                    />
                                </View>

                                <View style={styles.buttonRow}>
                                    {editingMedId && (
                                        <TouchableOpacity
                                            style={[styles.button, styles.cancelButton]}
                                            onPress={resetForm}
                                        >
                                            <Text style={styles.cancelButtonText}>Cancel</Text>
                                        </TouchableOpacity>
                                    )}
                                    <TouchableOpacity
                                        style={[styles.button, submitting && styles.buttonDisabled, { flex: 1 }]}
                                        onPress={handleSave}
                                        disabled={submitting}
                                    >
                                        {submitting ? (
                                            <ActivityIndicator color="#fff" />
                                        ) : (
                                            <>
                                                <Text style={styles.buttonText}>{editingMedId ? 'Update' : 'Add Medication'}</Text>
                                                <MaterialIcons name={editingMedId ? "save" : "add"} size={20} color="#fff" />
                                            </>
                                        )}
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F6F8FB' },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    scrollContent: { flexGrow: 1, padding: 24 },
    topNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
    headerTitle: { fontSize: 18, fontWeight: '600', color: '#1A202C' },

    section: { marginBottom: 24 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A202C', marginBottom: 12 },
    emptyText: { color: '#6B7280', fontStyle: 'italic' },

    medItemCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
    medItemInfo: { flex: 1 },
    medItemName: { fontSize: 16, fontWeight: '600', color: '#1A202C' },
    medItemDetails: { fontSize: 14, color: '#6B7280', marginTop: 4 },
    medItemActions: { flexDirection: 'row', gap: 12 },
    actionBtn: { padding: 4 },

    formContent: { width: '100%', maxWidth: 440, alignSelf: 'center' },
    card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 24, borderWidth: 1, borderColor: '#F3F4F6', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 3, position: 'relative', overflow: 'hidden' },
    cardAccent: { position: 'absolute', top: 0, left: 0, right: 0, height: 4, backgroundColor: '#0a60ff', opacity: 0.9 },
    formTitle: { fontSize: 18, fontWeight: '700', color: '#1A202C', marginBottom: 16 },
    form: { gap: 16 },
    inputGroup: { gap: 6 },
    label: { fontSize: 14, fontWeight: '600', color: '#1A202C', marginLeft: 4 },
    input: { height: 48, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, paddingHorizontal: 16, fontSize: 16, color: '#1A202C' },

    buttonRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
    button: { height: 48, backgroundColor: '#0a60ff', borderRadius: 8, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, shadowColor: '#3B82F6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
    buttonDisabled: { backgroundColor: '#94A3B8', shadowOpacity: 0, elevation: 0 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },

    cancelButton: { backgroundColor: '#F3F4F6', flex: 0.5, shadowOpacity: 0, elevation: 0, borderWidth: 1, borderColor: '#E5E7EB' },
    cancelButtonText: { color: '#4B5563', fontSize: 16, fontWeight: '600' },
});
