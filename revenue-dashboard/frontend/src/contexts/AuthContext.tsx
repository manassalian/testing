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
    // Capture SSO redirect status at mount - standard standard standard standard Keycloak params
    const [isSSORedirect] = useState(() =>
        window.location.search.includes('code=') ||
        window.location.search.includes('state=') ||
        window.location.hash.includes('code=') ||
        window.location.hash.includes('state=')
    );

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
            // Check for mock session first
            if (localStorage.getItem('auth_token') === 'mock_dev_token') {
                setIsAuthenticated(true);
                setUser({ name: 'Guest Developer', preferred_username: 'dev_guest' });
                setLoading(false);
                return;
            }

            try {
                // Initialize Keycloak
                const authenticated = await keycloakManager.initKeycloak();
                setIsAuthenticated(authenticated);

                if (authenticated) {
                    const kc = keycloakManager.getKeycloakInstance();
                    setKeycloakToken(kc.token || null);

                    const authTasks: Promise<any>[] = [];

                    // Backend token exchange
                    if (kc.token) {
                        authTasks.push(exchangeToken(kc.token));
                    }

                    // User profile load
                    authTasks.push(kc.loadUserProfile().then(profile => {
                        setUser({
                            ...profile,
                            name: profile.firstName && profile.lastName ? `${profile.firstName} ${profile.lastName}` : (profile.username || profile.email || 'User'),
                            preferred_username: profile.username || profile.email
                        });
                    }).catch(() => {
                        if (kc.tokenParsed) {
                            const parsed = kc.tokenParsed as any;
                            setUser({
                                name: parsed.name || parsed.preferred_username || parsed.email || 'User',
                                preferred_username: parsed.preferred_username || parsed.email
                            });
                        }
                    }));

                    // Only wait for token exchange if we don't have a local session yet
                    if (kc.token && !localStorage.getItem('auth_token')) {
                        await exchangeToken(kc.token);
                    } else if (kc.token) {
                        exchangeToken(kc.token); // Silently sync in background
                    }
                }
            } catch (error) {
                console.error('Auth initialization error:', error);
                setIsAuthenticated(false);
            } finally {
                setLoading(false); // ALWAYS release loading once check is done
            }
        };

        initAuth();

        const handleTokenRefresh = (newToken: string) => {
            setKeycloakToken(newToken);
            exchangeToken(newToken);
        };

        keycloakManager.onTokenRefresh(handleTokenRefresh);
    }, [exchangeToken]);

    const login = () => {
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

    // Splash screen ONLY for SSO redirects
    if (loading && isSSORedirect) {
        return (
            <div className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center gap-6">
                <style dangerouslySetInnerHTML={{
                    __html: `
                    @keyframes custom-bounce {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-10px); }
                    }
                    .dot-bounce {
                        animation: custom-bounce 0.6s infinite ease-in-out;
                    }
                `}} />
                <div className="flex gap-2.5">
                    <div className="w-3 h-3 bg-indigo-600 rounded-full dot-bounce" style={{ animationDelay: '0s' }} />
                    <div className="w-3 h-3 bg-indigo-600 rounded-full dot-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-3 h-3 bg-indigo-600 rounded-full dot-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Authenticating</span>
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
