import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, Platform, KeyboardAvoidingView, ScrollView, Modal, FlatList, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../src/store/authStore';
import { useAppTheme } from '../src/store/themeStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import { MaterialIcons } from '@expo/vector-icons';

export default function SignupScreen() {
    console.log("Signup Screen: Rendering");
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<'WORKER' | 'ADMIN'>('WORKER');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
    const [isRolePickerVisible, setIsRolePickerVisible] = useState(false);

    const [loading, setLoading] = useState(false);

    const { setAuth } = useAuthStore();
    const { colors, isDark } = useAppTheme();
    const router = useRouter();
    const styles = createStyles(colors);

    const handleSignup = async () => {
        console.log("Signup: Button Pressed!");

        if (!name || !email || !password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        console.log("Signup: Attempting registration...");
        setLoading(true);
        try {
            const debuggerHost = Constants.expoConfig?.hostUri;
            const localhost = debuggerHost?.split(':').shift();
            const API_URL = localhost
                ? `http://${localhost}:3000`
                : Platform.OS === 'android'
                    ? 'http://10.0.2.2:3000'
                    : 'http://localhost:3000';

            const response = await fetch(`${API_URL}/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role }),
            });

            const data = await response.json();

            if (response.ok) {
                console.log("Signup: Success, logging in...");

                // Auto-login
                const loginResponse = await fetch(`${API_URL}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password }),
                });

                if (loginResponse.ok) {
                    const loginData = await loginResponse.json();
                    const token = loginData.accessToken;

                    const meResponse = await fetch(`${API_URL}/me`, {
                        headers: { Authorization: `Bearer ${token}` },
                    });

                    if (meResponse.ok) {
                        const user = await meResponse.json();
                        setAuth(token, user);
                        // Router redirect handled by _layout.tsx
                    }
                } else {
                    Alert.alert('Success', 'Account created! Please log in.');
                    router.push('/login');
                }
            } else {
                Alert.alert('Signup Failed', data.message || 'Could not create account');
            }
        } catch (error) {
            console.error("Signup Error:", error);
            Alert.alert('Network Error', 'Could not connect to server');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
                    {/* Top Navigation */}
                    <View style={styles.topNav}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                            <MaterialIcons name="arrow-back" size={20} color={colors.textMain} />
                        </TouchableOpacity>
                        <View style={styles.stepIndicator}>
                            <Text style={styles.stepText}>Step 1 of 3</Text>
                        </View>
                    </View>

                    <View style={styles.formContent}>
                        {/* Header Section */}
                        <View style={styles.header}>
                            <Text style={styles.title}>Create Account</Text>
                            <Text style={styles.subtitle}>Please fill in your details to get started.</Text>
                        </View>

                        {/* Card Container */}
                        <View style={styles.card}>
                            <View style={styles.cardAccent} />

                            <View style={styles.form}>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Full Name</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="e.g. Dr. Jane Doe"
                                        placeholderTextColor={colors.textSub}
                                        value={name}
                                        onChangeText={setName}
                                        autoCapitalize="words"
                                    />
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Email Address</Text>
                                    <View style={styles.iconInputContainer}>
                                        <TextInput
                                            style={[styles.input, styles.pl12]}
                                            placeholder="name@hospital.com"
                                            placeholderTextColor={colors.textSub}
                                            value={email}
                                            onChangeText={setEmail}
                                            autoCapitalize="none"
                                            keyboardType="email-address"
                                        />
                                        <View style={styles.leftIcon}>
                                            <MaterialIcons name="mail" size={20} color={colors.textSub} />
                                        </View>
                                    </View>
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Role</Text>
                                    <TouchableOpacity
                                        style={styles.selectButton}
                                        onPress={() => setIsRolePickerVisible(true)}
                                    >
                                        <Text style={styles.selectButtonText}>
                                            {role === 'WORKER' ? 'Healthcare Worker' : 'Administrator'}
                                        </Text>
                                        <MaterialIcons name="expand-more" size={24} color={colors.textSub} />
                                    </TouchableOpacity>
                                    <View style={styles.infoRow}>
                                        <MaterialIcons name="info" size={14} color={colors.primary} />
                                        <Text style={styles.infoText}>Select your organizational role.</Text>
                                    </View>
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Password</Text>
                                    <View style={styles.iconInputContainer}>
                                        <TextInput
                                            style={[styles.input, styles.pr12]}
                                            placeholder="••••••••••••"
                                            placeholderTextColor={colors.textSub}
                                            value={password}
                                            onChangeText={setPassword}
                                            secureTextEntry={!isPasswordVisible}
                                        />
                                        <TouchableOpacity
                                            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                                            style={styles.rightIcon}
                                        >
                                            <MaterialIcons
                                                name={isPasswordVisible ? "visibility" : "visibility-off"}
                                                size={20}
                                                color={colors.textSub}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Confirm Password</Text>
                                    <View style={styles.iconInputContainer}>
                                        <TextInput
                                            style={[styles.input, styles.pr12]}
                                            placeholder="••••••••••••"
                                            placeholderTextColor={colors.textSub}
                                            value={confirmPassword}
                                            onChangeText={setConfirmPassword}
                                            secureTextEntry={!isConfirmPasswordVisible}
                                        />
                                        <TouchableOpacity
                                            onPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                                            style={styles.rightIcon}
                                        >
                                            <MaterialIcons
                                                name={isConfirmPasswordVisible ? "visibility" : "visibility-off"}
                                                size={20}
                                                color={colors.textSub}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                <TouchableOpacity
                                    style={[styles.button, loading && styles.buttonDisabled]}
                                    onPress={handleSignup}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <ActivityIndicator color="#fff" />
                                    ) : (
                                        <>
                                            <Text style={styles.buttonText}>Create Account</Text>
                                            <MaterialIcons name="arrow-forward" size={20} color="#fff" />
                                        </>
                                    )}
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Footer */}
                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Already have an account? </Text>
                            <TouchableOpacity onPress={() => router.push('/login')}>
                                <Text style={styles.loginLink}>Log in</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.legalContainer}>
                            <Text style={styles.legalText}>
                                By signing up, you agree to our Terms of Service and Privacy Policy.
                            </Text>
                        </View>

                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* Simple Role Picker Modal */}
            <Modal
                visible={isRolePickerVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setIsRolePickerVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setIsRolePickerVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <TouchableOpacity
                            style={styles.modalItem}
                            onPress={() => { setRole('WORKER'); setIsRolePickerVisible(false); }}
                        >
                            <Text style={[styles.modalItemText, role === 'WORKER' && styles.selectedRole]}>Healthcare Worker</Text>
                            {role === 'WORKER' && <MaterialIcons name="check" size={20} color={colors.primary} />}
                        </TouchableOpacity>
                        <View style={styles.modalDivider} />
                        <TouchableOpacity
                            style={styles.modalItem}
                            onPress={() => { setRole('ADMIN'); setIsRolePickerVisible(false); }}
                        >
                            <Text style={[styles.modalItemText, role === 'ADMIN' && styles.selectedRole]}>Administrator</Text>
                            {role === 'ADMIN' && <MaterialIcons name="check" size={20} color={colors.primary} />}
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </SafeAreaView>
    );
}

const createStyles = (colors: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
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
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    stepIndicator: {
        backgroundColor: colors.iconBg,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 9999,
    },
    stepText: {
        color: colors.primary,
        fontSize: 12,
        fontWeight: '600',
    },
    formContent: {
        flex: 1,
        maxWidth: 440,
        width: '100%',
        alignSelf: 'center',
    },
    header: {
        marginBottom: 24,
        paddingHorizontal: 8,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: colors.textMain,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: colors.textSub,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 24,
        borderWidth: 1,
        borderColor: colors.border,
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
        backgroundColor: colors.primary,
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
        color: colors.textMain,
        marginLeft: 4,
    },
    input: {
        height: 48,
        backgroundColor: colors.card, // Ensure input bg is card color (white or dark)
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        color: colors.textMain,
    },
    iconInputContainer: {
        position: 'relative',
        justifyContent: 'center',
    },
    pl12: {
        paddingLeft: 44,
    },
    pr12: {
        paddingRight: 48,
    },
    leftIcon: {
        position: 'absolute',
        left: 14,
        zIndex: 1,
    },
    rightIcon: {
        position: 'absolute',
        right: 0,
        height: '100%',
        paddingHorizontal: 12,
        justifyContent: 'center',
        zIndex: 1,
    },
    selectButton: {
        height: 48,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    selectButtonText: {
        fontSize: 16,
        color: colors.textMain,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
        marginLeft: 4,
        gap: 4,
    },
    infoText: {
        fontSize: 12,
        color: colors.textSub,
    },
    button: {
        height: 48,
        backgroundColor: colors.primary,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonDisabled: {
        backgroundColor: colors.textSub,
        shadowOpacity: 0,
        elevation: 0,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 24,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 15,
        color: colors.textSub,
    },
    loginLink: {
        color: colors.primary,
        fontWeight: '700',
        fontSize: 15,
    },
    legalContainer: {
        marginTop: 32,
        alignItems: 'center',
        opacity: 0.6,
    },
    legalText: {
        fontSize: 12,
        color: colors.textSub,
        textAlign: 'center',
        maxWidth: 200,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '80%',
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 8,
        maxWidth: 340,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalItem: {
        paddingVertical: 16,
        paddingHorizontal: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    modalItemText: {
        fontSize: 16,
        color: colors.textSub,
        fontWeight: '500',
    },
    selectedRole: {
        color: colors.primary,
        fontWeight: '700',
    },
    modalDivider: {
        height: 1,
        backgroundColor: colors.border,
    },
});
