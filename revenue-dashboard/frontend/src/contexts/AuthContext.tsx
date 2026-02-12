import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { keycloakManager } from '@/services/auth/KeycloakManager';
import { apiConfig } from '@/services/api/client';

interface AuthContextType {
    isAuthenticated: boolean;
    user: any | null;
    keycloakToken: string | null;
    localToken: string | null;
    buId: string | null;
    login: () => void;
    loginAsGuest: () => void;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<any | null>(null);
    const [keycloakToken, setKeycloakToken] = useState<string | null>(null);
    const [localToken, setLocalToken] = useState<string | null>(null);
    const [buId, setBuId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const loginAsGuest = useCallback(() => {
        setIsAuthenticated(true);
        setUser({ name: 'Guest Developer', preferred_username: 'dev_guest' });
        setLocalToken('mock_dev_token');
        localStorage.setItem('auth_token', 'mock_dev_token');
        setLoading(false);
    }, []);

    const exchangeToken = useCallback(async (kcToken: string) => {
        try {
            const response = await fetch(`${apiConfig.baseUrl}/auth/token`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${kcToken}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                console.error('Failed to exchange token', response.statusText);
                return;
            }

            const data = await response.json();
            const token = data.access_token;
            setLocalToken(token);
            localStorage.setItem('auth_token', token);
            setBuId(data.bu_id);
            // Optionally store user details from data if available
            console.log('Token exchanged successfully, Local Token set.');
        } catch (error) {
            console.error('Error exchanging token:', error);
        }
    }, []);

    useEffect(() => {
        const initAuth = async () => {
            // If we already have a mock dev token, stay logged in
            if (localStorage.getItem('auth_token') === 'mock_dev_token') {
                setIsAuthenticated(true);
                setUser({ name: 'Guest Developer', preferred_username: 'dev_guest' });
                setLoading(false);
                return;
            }

            try {
                const authenticated = await keycloakManager.initKeycloak();
                setIsAuthenticated(authenticated);

                if (authenticated) {
                    const kc = keycloakManager.getKeycloakInstance();
                    setKeycloakToken(kc.token || null);

                    if (kc.token) {
                        await exchangeToken(kc.token);
                    }

                    // Load user profile
                    try {
                        const profile = await kc.loadUserProfile();
                        setUser(profile);
                    } catch (err) {
                        console.error('Failed to load user profile', err);
                    }
                }
            } catch (error) {
                console.error('Auth initialization error:', error);
            } finally {
                setLoading(false);
            }
        };

        initAuth();

        // Listen for token refreshes
        keycloakManager.onTokenRefresh((newToken) => {
            setKeycloakToken(newToken);
            // Re-exchange token on refresh to keep local session alive?
            // Depends on backend token expiry vs KC token expiry.
            // For now, let's re-exchange to be safe.
            exchangeToken(newToken);
        });
    }, [exchangeToken]);

    const login = () => {
        keycloakManager.getKeycloakInstance().login();
    };

    const logout = () => {
        keycloakManager.logout();
        setLocalToken(null);
        localStorage.removeItem('auth_token');
        setKeycloakToken(null);
        setIsAuthenticated(false);
        setUser(null);
    };

    if (loading) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-slate-50 z-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-500 rounded-full animate-spin" />
                    <span className="text-slate-500 font-medium tracking-widest text-xs uppercase">Authenticating...</span>
                </div>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={{
            isAuthenticated,
            user,
            keycloakToken,
            localToken,
            buId,
            login,
            loginAsGuest,
            logout,
            loading
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
