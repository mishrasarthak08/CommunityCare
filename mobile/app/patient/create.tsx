import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useAuthStore } from '../../src/store/authStore';
import { useAppTheme } from '../../src/store/themeStore';
import Constants from 'expo-constants';

export default function CreatePatientScreen() {
    const router = useRouter();
    const { token } = useAuthStore();
    const { colors, isDark } = useAppTheme();
    const styles = createStyles(colors);
    const [loading, setLoading] = useState(false);

    // Form State
    const [name, setName] = useState('');
    const [contactInfo, setContactInfo] = useState('');
    const [address, setAddress] = useState('');
    const [dob, setDob] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);

    const onDateChange = (event: any, selectedDate?: Date) => {
        const currentDate = selectedDate || dob;
        setShowDatePicker(Platform.OS === 'ios');
        setDob(currentDate);
    };

    const handleCreate = async () => {
        if (!name.trim()) {
            Alert.alert('Error', 'Patient Name is required');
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

            const response = await fetch(`${API_URL}/patients`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    name,
                    dob: dob.toISOString(),
                    contactInfo,
                    address,
                }),
            });

            if (response.ok) {
                Alert.alert('Success', 'Patient created successfully', [
                    { text: 'OK', onPress: () => router.back() }
                ]);
            } else {
                console.error('Failed to create patient', response.status);
                Alert.alert('Error', 'Failed to create patient');
            }
        } catch (error) {
            console.error('Error creating patient:', error);
            Alert.alert('Error', 'Could not connect to server');
        } finally {
            setLoading(false);
        }
    };

    const formattedDate = dob.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <MaterialIcons name="arrow-back-ios-new" size={24} color={colors.textMain} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Create Patient</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.form}>

                    {/* Name */}
                    <View style={styles.card}>
                        <Text style={styles.label}>FULL NAME</Text>
                        <TextInput
                            style={styles.input}
                            value={name}
                            onChangeText={setName}
                            placeholder="e.g. John Doe"
                            placeholderTextColor={colors.textSub}
                        />
                    </View>

                    {/* DOB */}
                    <View style={styles.card}>
                        <Text style={styles.label}>DATE OF BIRTH</Text>
                        <TouchableOpacity
                            style={styles.dateBtn}
                            onPress={() => setShowDatePicker(true)}
                        >
                            <MaterialIcons name="calendar-today" size={20} color={colors.primary} />
                            <Text style={styles.valueText}>{formattedDate}</Text>
                        </TouchableOpacity>
                        {showDatePicker && (
                            <DateTimePicker
                                value={dob}
                                mode="date"
                                display="default"
                                onChange={onDateChange}
                                maximumDate={new Date()}
                                themeVariant={isDark ? 'dark' : 'light'}
                            />
                        )}
                    </View>

                    {/* Contact Info */}
                    <View style={styles.card}>
                        <Text style={styles.label}>CONTACT INFO</Text>
                        <TextInput
                            style={styles.input}
                            value={contactInfo}
                            onChangeText={setContactInfo}
                            placeholder="Phone number or email"
                            placeholderTextColor={colors.textSub}
                            keyboardType="phone-pad"
                        />
                    </View>

                    {/* Address */}
                    <View style={styles.card}>
                        <Text style={styles.label}>ADDRESS</Text>
                        <TextInput
                            style={styles.textArea}
                            value={address}
                            onChangeText={setAddress}
                            placeholder="Street address, City, Zip"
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
                        <Text style={styles.submitBtnText}>Create Patient</Text>
                    )}
                </TouchableOpacity>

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
    dateBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    valueText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textMain,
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
});
