import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../store/authStore';

const QUEUE_KEY = 'offline_mutation_queue';

interface Mutation {
    id: string;
    type: 'CREATE' | 'UPDATE' | 'DELETE';
    endpoint: string;
    payload: any;
    timestamp: number;
}

export class SyncService {
    static async queueMutation(mutation: Omit<Mutation, 'id' | 'timestamp'>) {
        const queue = await this.getQueue();
        const newMutation: Mutation = {
            ...mutation,
            id: Math.random().toString(36).substring(7),
            timestamp: Date.now(),
        };
        queue.push(newMutation);
        await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
        // Try to sync immediately if online
        this.sync();
    }

    static async getQueue(): Promise<Mutation[]> {
        const json = await AsyncStorage.getItem(QUEUE_KEY);
        return json ? JSON.parse(json) : [];
    }

    static async sync() {
        const queue = await this.getQueue();
        if (queue.length === 0) return;

        const token = useAuthStore.getState().token;
        if (!token) return;

        const API_URL = 'http://localhost:3000'; // Should be config

        const remainingQueue: Mutation[] = [];

        for (const mutation of queue) {
            try {
                const response = await fetch(`${API_URL}${mutation.endpoint}`, {
                    method: mutation.type === 'CREATE' ? 'POST' : mutation.type === 'UPDATE' ? 'PATCH' : 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(mutation.payload),
                });

                if (!response.ok) {
                    // If 5xx, keep in queue. If 4xx, maybe discard?
                    // For simple logic, keep if network error, discard if logic error (or log).
                    console.error(`Failed to sync mutation ${mutation.id}: ${response.status}`);
                    // If retryable, push nicely. For now, assume success or discard to avoid block.
                    // Real offline logic needs robust retry policy.
                }
            } catch (e) {
                // Network error, keep in queue
                remainingQueue.push(mutation);
            }
        }

        await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(remainingQueue));
    }
}
