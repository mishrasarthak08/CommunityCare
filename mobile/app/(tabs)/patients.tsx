import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../src/store/authStore';

const API_URL = 'http://localhost:3000';

export default function PatientsScreen() {
    const { token } = useAuthStore();

    const { data: patients, isLoading, error } = useQuery({
        queryKey: ['patients'],
        queryFn: async () => {
            const response = await fetch(`${API_URL}/patients`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!response.ok) throw new Error('Failed to fetch patients');
            return response.json();
        }
    });

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>Error: {error.message}</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Patients</Text>
            <FlatList
                data={patients}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.detail}>{item.address || 'No address'}</Text>
                        {item.assignedToUser && (
                            <Text style={styles.meta}>Assigned to: {item.assignedToUser.email}</Text>
                        )}
                    </View>
                )}
                contentContainerStyle={{ gap: 12 }}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#1e293b',
    },
    item: {
        padding: 16,
        backgroundColor: '#f8fafc',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    name: {
        fontSize: 18,
        fontWeight: '600',
        color: '#0f172a',
    },
    detail: {
        fontSize: 14,
        color: '#64748b',
        marginTop: 4,
    },
    meta: {
        fontSize: 12,
        color: '#94a3b8',
        marginTop: 8,
        fontStyle: 'italic',
    },
    error: {
        color: 'red',
    }
});
