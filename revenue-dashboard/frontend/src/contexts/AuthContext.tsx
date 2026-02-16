import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { keycloakManager } from '@/services/auth/KeycloakManager';
import { apiConfig } from '@/services/api/client';
import toast from 'react-hot-toast';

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
    // Check if we are in a redirect loop from Keycloak to show loading immediately
    const isRedirect = window.location.search.includes('code=') || window.location.search.includes('state=');
    const [loading, setLoading] = useState(isRedirect);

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
                // Handle 401 Unauthorized - Session expired
                if (response.status === 401) {
                    console.error('Session expired - Token exchange failed with 401');
                    
                    // Clear local state
                    setLocalToken(null);
                    setKeycloakToken(null);
                    setIsAuthenticated(false);
                    setUser(null);
                    localStorage.removeItem('auth_token');
                    
                    // Show user-friendly message
                    toast.error('Your session has expired. Please log in again.', {
                        duration: 4000,
                        position: 'top-center',
                    });
                    
                    // Redirect to login
                    await keycloakManager.logout();
                    
                    return;
                }
                
                console.error('Failed to exchange token', response.statusText);
                return;
            }

            const data = await response.json();
            const token = data.access_token;
            setLocalToken(token);
            localStorage.setItem('auth_token', token);
            setBuId(data.bu_id);
            console.log('Token exchanged successfully, Local Token set.');
        } catch (error) {
            console.error('Error exchanging token:', error);
            // Handle network errors
            toast.error('Authentication failed. Please check your connection and try again.');
            setIsAuthenticated(false);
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

                    // FIX: Wait for token exchange to complete before proceeding
                    if (kc.token) {
                        try {
                            await exchangeToken(kc.token);

                            // FIX: Verify token was actually stored
                            const storedToken = localStorage.getItem('auth_token');
                            if (!storedToken || storedToken === 'mock_dev_token') {
                                console.error("Token exchange completed but no valid token stored");
                                setIsAuthenticated(false);
                                setLocalToken(null);
                                setLoading(false);
                                return;
                            }

                            console.log("✅ Token exchange verified, localToken ready");
                        } catch (e) {
                            console.error("Token exchange failed", e);
                            setIsAuthenticated(false); // FIX: Reset auth state on failure
                            setLocalToken(null);
                            setLoading(false);
                            return;
                        }
                    }

                    // Load user profile
                    try {
                        const profile = await kc.loadUserProfile();
                        console.log("Loaded Keycloak Profile:", profile);

                        // Construct a displayable user object even if some fields are missing
                        const userProfile = {
                            ...profile,
                            name: profile.firstName && profile.lastName ? `${profile.firstName} ${profile.lastName}` : (profile.username || profile.email || 'Keycloak User'),
                            preferred_username: profile.username || profile.email
                        };

                        setUser(userProfile);
                    } catch (err) {
                        console.error('Failed to load user profile', err);
                        // Fallback using token parsing if profile load fails
                        if (kc.tokenParsed) {
                            const parsed = kc.tokenParsed as any;
                            setUser({
                                name: parsed.name || parsed.preferred_username || parsed.email || 'User',
                                preferred_username: parsed.preferred_username || parsed.email
                            });
                        }
                    }
                } else {
                    setUser(null);
                    setIsAuthenticated(false);
                }
            } catch (error) {
                console.error('Auth initialization error:', error);
                setIsAuthenticated(false); // FIX: Ensure auth is false on error
            } finally {
                // FIX: Only stop loading after ALL auth operations complete
                // This ensures localToken is set before components try to fetch data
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
        console.log('Login button clicked, triggering Keycloak login...');
        keycloakManager.login();
    };

    const logout = async () => {
        await keycloakManager.logout();
        setLocalToken(null);
        localStorage.removeItem('auth_token');
        setKeycloakToken(null);
        setIsAuthenticated(false);
        setUser(null);
    };

    // Minimal Loading Screen
    if (loading) {
        return (
            <div className="fixed inset-0 bg-white/50 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-in fade-in duration-200">
                <div className="w-10 h-10 rounded-full border-2 border-indigo-100 border-t-indigo-600 animate-spin" />
                <span className="mt-3 text-[10px] font-bold tracking-[0.2em] text-indigo-400 uppercase">Authenticating</span>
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
