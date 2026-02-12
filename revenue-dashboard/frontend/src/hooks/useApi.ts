import { useMemo } from 'react';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';
import { apiConfig } from '@/services/api/client';

export const useApi = () => {
    const { localToken } = useAuth();

    const api = useMemo(() => {
        const instance = axios.create({
            baseURL: apiConfig.baseUrl,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        instance.interceptors.request.use(
            (config) => {
                if (localToken) {
                    config.headers.Authorization = `Bearer ${localToken}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        instance.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response?.status === 401) {
                    // Start token refresh flow via AuthContext if needed
                    console.error('API Unauthorized - Token may be expired');
                }
                return Promise.reject(error);
            }
        );

        return instance;
    }, [localToken]);

    return api;
};
