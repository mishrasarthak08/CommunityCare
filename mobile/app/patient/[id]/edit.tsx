import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuthStore } from '../../../src/store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import { MaterialIcons } from '@expo/vector-icons';

export default function EditPatientScreen() {
    const { id } = useLocalSearchParams();
    const [name, setName] = useState('');
    const [dob, setDob] = useState('');
    const [contactInfo, setContactInfo] = useState('');
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const { token } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        fetchPatientDetails();
    }, [id]);

    const fetchPatientDetails = async () => {
        try {
            const debuggerHost = Constants.expoConfig?.hostUri;
            const localhost = debuggerHost?.split(':').shift();
            const API_URL = localhost
                ? `http://${localhost}:3000`
                : Platform.OS === 'android'
                    ? 'http://10.0.2.2:3000'
                    : 'http://localhost:3000';

            const response = await fetch(`${API_URL}/patients/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (response.ok) {
                const data = await response.json();
                setName(data.name || '');
                // Format DOB to YYYY-MM-DD for input if present
                setDob(data.dob ? data.dob.split('T')[0] : '');
                setContactInfo(data.contactInfo || '');
                setAddress(data.address || '');
            } else {
                Alert.alert('Error', 'Failed to load patient details');
            }
        } catch (error) {
            console.error('Error fetching patient:', error);
            Alert.alert('Error', 'Could not connect to server');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!name) {
            Alert.alert('Error', 'Name is required');
            return;
        }

        setSaving(true);
        try {
            const debuggerHost = Constants.expoConfig?.hostUri;
            const localhost = debuggerHost?.split(':').shift();
            const API_URL = localhost
                ? `http://${localhost}:3000`
                : Platform.OS === 'android'
                    ? 'http://10.0.2.2:3000'
                    : 'http://localhost:3000';

            const response = await fetch(`${API_URL}/patients/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    name,
                    dob: dob || undefined,
                    contactInfo,
                    address
                }),
            });

            if (response.ok) {
                Alert.alert('Success', 'Patient details updated');
                router.back();
            } else {
                const data = await response.json();
                Alert.alert('Error', data.message || 'Failed to update patient');
            }
        } catch (error) {
            console.error('Error updating patient:', error);
            Alert.alert('Error', 'Could not connect to server');
        } finally {
            setSaving(false);
        }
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
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
                    {/* Top Navigation */}
                    <View style={styles.topNav}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                            <MaterialIcons name="arrow-back" size={20} color="#1A202C" />
                        </TouchableOpacity>
                        <View style={styles.headerTextContainer}>
                            <Text style={styles.headerTitle}>Edit Patient</Text>
                        </View>
                        <View style={{ width: 40 }} />
                    </View>

                    <View style={styles.formContent}>
                        {/* Card Container */}
                        <View style={styles.card}>
                            <View style={styles.cardAccent} />

                            <View style={styles.form}>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Full Name</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Patient Name"
                                        placeholderTextColor="#9CA3AF"
                                        value={name}
                                        onChangeText={setName}
                                        autoCapitalize="words"
                                    />
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Date of Birth (YYYY-MM-DD)</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="YYYY-MM-DD"
                                        placeholderTextColor="#9CA3AF"
                                        value={dob}
                                        onChangeText={setDob}
                                    />
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Contact Info</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Phone or Email"
                                        placeholderTextColor="#9CA3AF"
                                        value={contactInfo}
                                        onChangeText={setContactInfo}
                                    />
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Address</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Address"
                                        placeholderTextColor="#9CA3AF"
                                        value={address}
                                        onChangeText={setAddress}
                                        multiline
                                    />
                                </View>

                                <TouchableOpacity
                                    style={[styles.button, saving && styles.buttonDisabled]}
                                    onPress={handleSave}
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <ActivityIndicator color="#fff" />
                                    ) : (
                                        <>
                                            <Text style={styles.buttonText}>Save Changes</Text>
                                            <MaterialIcons name="save" size={20} color="#fff" />
                                        </>
                                    )}
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FB',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        flexGrow: 1,
        padding: 24,
    },
    topNav: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
        zIndex: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    headerTextContainer: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1A202C',
    },
    formContent: {
        flex: 1,
        maxWidth: 440,
        width: '100%',
        alignSelf: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 24,
        borderWidth: 1,
        borderColor: '#F3F4F6',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 3,
        overflow: 'hidden',
        position: 'relative',
    },
    cardAccent: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 4,
        backgroundColor: '#0a60ff',
        opacity: 0.9,
    },
    form: {
        gap: 20,
        marginTop: 8,
    },
    inputGroup: {
        gap: 6,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A202C',
        marginLeft: 4,
    },
    input: {
        height: 48,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#1A202C',
    },
    button: {
        height: 48,
        backgroundColor: '#0a60ff',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonDisabled: {
        backgroundColor: '#94A3B8',
        shadowOpacity: 0,
        elevation: 0,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});
