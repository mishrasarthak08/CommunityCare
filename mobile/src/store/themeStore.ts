import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '../constants/colors';
import { useColorScheme } from 'react-native';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeState {
    mode: ThemeMode;
    setMode: (mode: ThemeMode) => void;
}

export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ({
            mode: 'light', // default
            setMode: (mode) => set({ mode }),
        }),
        {
            name: 'theme-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);

// Helper hook to get current colors
export const useAppTheme = () => {
    const { mode } = useThemeStore();
    const systemScheme = useColorScheme();

    const activeScheme = mode === 'system' ? systemScheme || 'light' : mode;

    return {
        colors: Colors[activeScheme],
        isDark: activeScheme === 'dark',
        mode
    };
};
