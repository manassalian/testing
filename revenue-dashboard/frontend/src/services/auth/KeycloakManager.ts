import Keycloak from 'keycloak-js';

const KEYCLOAK_SESSION_KEY = 'keycloakSession';
const TOKEN_REFRESH_INTERVAL = 4 * 60 * 1000; // 4 minutes

interface StoredKeycloakSession {
    token: string;
    refreshToken: string;
    idToken?: string;
    timeSkew: number;
    authenticated: boolean;
}

class KeycloakManager {
    private static instance: KeycloakManager;
    private keycloakInstance: Keycloak | null = null;
    private refreshInterval: NodeJS.Timeout | null = null;
    private listeners: ((token: string) => void)[] = [];

    private constructor() { }

    static getInstance(): KeycloakManager {
        if (!KeycloakManager.instance) {
            KeycloakManager.instance = new KeycloakManager();
        }
        return KeycloakManager.instance;
    }

    private getKeycloakConfig() {
        let url = import.meta.env.VITE_KEYCLOAK_URL || 'http://localhost:8080';
        // Remove trailing slash if present
        if (url.endsWith('/')) {
            url = url.slice(0, -1);
        }
        return {
            url: url,
            realm: import.meta.env.VITE_KEYCLOAK_REALM || 'myrealm',
            clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'myclient',
        };
    }

    getKeycloakInstance(): Keycloak {
        if (!this.keycloakInstance) {
            const config = this.getKeycloakConfig();
            console.log('Creating new Keycloak instance with:', config);
            this.keycloakInstance = new (Keycloak as any)(config);
        }

        // If we have an error in the URL, clear any stored token to force a clean slate
        const params = new URLSearchParams(window.location.search);
        if (params.get('error')) {
            console.log('Login error detected in URL, clearing session');
            this.removeSession();
        }

        return this.keycloakInstance!;
    }

    async login() {
        console.log('KeycloakManager.login() called');
        const kc = this.getKeycloakInstance();

        const loginOptions = {
            redirectUri: window.location.origin + '/'
        };

        console.log('Triggering kc.login() with options:', loginOptions);
        try {
            await kc.login(loginOptions);
            console.log('kc.login() call returned (usually doesn\'t happen due to redirect)');
        } catch (error) {
            console.error('Keycloak login execution error:', error);
        }
    }

    private initializationPromise: Promise<boolean> | null = null;

    async initKeycloak(redirectPath: string = '/'): Promise<boolean> {
        if (this.initializationPromise) {
            return this.initializationPromise;
        }

        this.initializationPromise = (async () => {
            console.log('Initializing Keycloak with config:', this.getKeycloakConfig());
            try {
                const kc = this.getKeycloakInstance();

                // Check if already authenticated to avoid re-init
                if (kc.authenticated) {
                    return true;
                }

                const storedSession = this.getStoredSession();

                const initOptions = {
                    onLoad: 'check-sso',
                    silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
                    flow: 'standard',
                    redirectUri: window.location.origin + redirectPath,
                    token: storedSession?.token,
                    refreshToken: storedSession?.refreshToken,
                    idToken: storedSession?.idToken,
                    timeSkew: storedSession?.timeSkew,
                    checkLoginIframe: true,
                    pkceMethod: 'S256',
                };

                console.log('Calling Keycloak init...');
                const authenticated = await kc.init(initOptions as any);
                console.log('Keycloak init complete. Authenticated:', authenticated);

                if (authenticated) {
                    this.updateSession(kc);
                    this.startTokenRefresh(kc);
                }

                return authenticated;
            } catch (error) {
                console.error('Keycloak init error detailed:', error);
                this.removeSession();
                return false;
            } finally {
                this.initializationPromise = null;
            }
        })();

        return this.initializationPromise;
    }

    private startTokenRefresh(kc: Keycloak): void {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }

        this.refreshInterval = setInterval(async () => {
            try {
                const refreshed = await kc.updateToken(30);
                if (refreshed) {
                    this.updateSession(kc);
                    this.notifyListeners(kc.token || '');
                }
            } catch (error) {
                console.error('Token refresh failed:', error);
                this.removeSession();
            }
        }, TOKEN_REFRESH_INTERVAL);
    }

    getToken(): string | undefined {
        return this.keycloakInstance?.token;
    }

    async logout() {
        console.log('KeycloakManager.logout() called');
        if (this.keycloakInstance) {
            try {
                await this.keycloakInstance.logout({
                    // Redirect back to the app root (Landing Page) after logout
                    redirectUri: window.location.origin,
                });
            } catch (error) {
                console.error('Keycloak logout error:', error);
                // Fallback: Manually redirect if KC logout fails but we want to clear local state
                window.location.href = window.location.origin;
            } finally {
                this.removeSession();
            }
        } else {
            // If no instance, just clear local storage
            this.removeSession();
            window.location.reload();
        }
    }

    saveSession(kc: Keycloak): void {
        const sessionData: StoredKeycloakSession = {
            token: kc.token || '',
            refreshToken: kc.refreshToken || '',
            idToken: kc.idToken,
            timeSkew: kc.timeSkew || 0,
            authenticated: kc.authenticated || false,
        };
        localStorage.setItem(KEYCLOAK_SESSION_KEY, JSON.stringify(sessionData));
    }

    removeSession(): void {
        localStorage.removeItem(KEYCLOAK_SESSION_KEY);
        if (this.refreshInterval) clearInterval(this.refreshInterval);
    }

    updateSession(kc: Keycloak): void {
        this.saveSession(kc);
    }

    getStoredSession(): StoredKeycloakSession | null {
        const sessionData = localStorage.getItem(KEYCLOAK_SESSION_KEY);
        if (!sessionData) return null;
        try {
            return JSON.parse(sessionData);
        } catch {
            return null;
        }
    }

    onTokenRefresh(callback: (token: string) => void) {
        this.listeners.push(callback);
    }

    private notifyListeners(token: string) {
        this.listeners.forEach(listener => listener(token));
    }
}

export const keycloakManager = KeycloakManager.getInstance();
