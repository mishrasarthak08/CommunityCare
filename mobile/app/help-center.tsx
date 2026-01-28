import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const THEME = {
    primary: '#0a60ff',
    bg: '#f5f7fa',
    surface: '#ffffff',
    textMain: '#0c121d',
    textSub: '#64748b',
    border: '#e2e8f0',
};

export default function HelpCenterScreen() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [sending, setSending] = useState(false);

    const handleSend = () => {
        if (!name || !email || !message) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setSending(true);
        // Simulate backend call
        setTimeout(() => {
            setSending(false);
            Alert.alert('Message Sent', 'We have received your message and will get back to you shortly.', [
                { text: 'OK', onPress: () => router.back() }
            ]);
        }, 1500);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <MaterialIcons name="arrow-back-ios" size={20} color={THEME.textMain} style={{ marginLeft: 6 }} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Support & Info</Text>
                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    {/* Contact Card */}
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.cardTitle}>Get in Touch</Text>
                            <Text style={styles.cardSubtitle}>We're here to help you with any questions.</Text>
                        </View>

                        <View style={styles.form}>
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Full Name</Text>
                                <View style={styles.inputContainer}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Jane Doe"
                                        value={name}
                                        onChangeText={setName}
                                        placeholderTextColor="#94a3b8"
                                    />
                                    <MaterialIcons name="person" size={20} color="#94a3b8" style={styles.inputIcon} />
                                </View>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Email Address</Text>
                                <View style={styles.inputContainer}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="jane@example.com"
                                        value={email}
                                        onChangeText={setEmail}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        placeholderTextColor="#94a3b8"
                                    />
                                    <MaterialIcons name="mail" size={20} color="#94a3b8" style={styles.inputIcon} />
                                </View>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Message</Text>
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    placeholder="How can we help you?"
                                    value={message}
                                    onChangeText={setMessage}
                                    multiline
                                    textAlignVertical="top"
                                    placeholderTextColor="#94a3b8"
                                />
                            </View>

                            <TouchableOpacity
                                style={[styles.sendButton, sending && styles.sendButtonDisabled]}
                                onPress={handleSend}
                                disabled={sending}
                            >
                                <Text style={styles.sendButtonText}>{sending ? 'Sending...' : 'Send Message'}</Text>
                                {!sending && <MaterialIcons name="send" size={18} color="#FFF" />}
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* About Card */}
                    <View style={[styles.card, styles.aboutCard]}>
                        <View style={styles.logoContainer}>
                            <MaterialIcons name="local-hospital" size={32} color={THEME.primary} />
                        </View>
                        <Text style={styles.appName}>CommunityCare</Text>
                        <View style={styles.versionBadge}>
                            <Text style={styles.versionText}>Version 1.0.4</Text>
                        </View>

                        <View style={styles.linksContainer}>
                            <TouchableOpacity style={styles.linkRow}>
                                <View style={styles.linkLeft}>
                                    <View style={styles.linkIconContainer}>
                                        <MaterialIcons name="security" size={20} color={THEME.primary} />
                                    </View>
                                    <Text style={styles.linkText}>Privacy Policy</Text>
                                </View>
                                <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
                            </TouchableOpacity>

                            <TouchableOpacity style={[styles.linkRow, styles.linkRowBorder]}>
                                <View style={styles.linkLeft}>
                                    <View style={styles.linkIconContainer}>
                                        <MaterialIcons name="description" size={20} color={THEME.primary} />
                                    </View>
                                    <Text style={styles.linkText}>Terms of Service</Text>
                                </View>
                                <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.copyright}>© 2026 CommunityCare Inc. All rights reserved.</Text>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: THEME.bg,
    },
    header: {
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        backgroundColor: 'rgba(245, 247, 250, 0.9)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: THEME.textMain,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 40,
        gap: 24,
    },
    card: {
        backgroundColor: THEME.surface,
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    cardHeader: {
        marginBottom: 20,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: THEME.textMain,
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: 14,
        color: THEME.textSub,
    },
    form: {
        gap: 16,
    },
    inputGroup: {
        gap: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: THEME.textMain,
        marginLeft: 4,
    },
    inputContainer: {
        position: 'relative',
        justifyContent: 'center',
    },
    input: {
        backgroundColor: THEME.bg,
        borderRadius: 12,
        height: 48,
        paddingHorizontal: 16,
        paddingRight: 40,
        fontSize: 16,
        color: THEME.textMain,
        borderWidth: 1,
        borderColor: 'transparent', // Can add focus state logic if needed
    },
    inputIcon: {
        position: 'absolute',
        right: 16,
    },
    textArea: {
        height: 128,
        paddingTop: 16,
        paddingRight: 16,
    },
    sendButton: {
        backgroundColor: THEME.primary,
        height: 48,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 8,
        shadowColor: THEME.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    sendButtonDisabled: {
        opacity: 0.7,
    },
    sendButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },

    // About Card Styles
    aboutCard: {
        alignItems: 'center',
        padding: 24,
    },
    logoContainer: {
        width: 80,
        height: 80,
        borderRadius: 20,
        backgroundColor: 'rgba(10, 96, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(10, 96, 255, 0.1)',
    },
    appName: {
        fontSize: 20,
        fontWeight: '700',
        color: THEME.textMain,
        marginBottom: 4,
    },
    versionBadge: {
        backgroundColor: '#f1f5f9',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 100,
        marginBottom: 24,
    },
    versionText: {
        fontSize: 12,
        fontWeight: '600',
        color: THEME.textSub,
    },
    linksContainer: {
        width: '100%',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#f1f5f9',
    },
    linkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 8,
    },
    linkRowBorder: {
        borderTopWidth: 1,
        borderColor: '#f1f5f9',
    },
    linkLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    linkIconContainer: {
        padding: 8,
        backgroundColor: 'rgba(10, 96, 255, 0.1)',
        borderRadius: 8,
    },
    linkText: {
        fontSize: 16,
        fontWeight: '500',
        color: THEME.textMain,
    },
    copyright: {
        fontSize: 12,
        color: '#94a3b8',
        marginTop: 24,
    },
});
