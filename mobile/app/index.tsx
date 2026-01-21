import { Redirect } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../src/store/authStore';

export default function Index() {
    const { isAuthenticated } = useAuthStore();

    // Simple direct component usage
    return <Redirect href={isAuthenticated ? "/(tabs)" : "/login"} />;
}
