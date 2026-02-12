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
        return {
            url: import.meta.env.VITE_KEYCLOAK_URL || 'http://localhost:8080',
            realm: import.meta.env.VITE_KEYCLOAK_REALM || 'myrealm',
            clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'myclient',
        };
    }

    getKeycloakInstance(): Keycloak {
        if (!this.keycloakInstance) {
            this.keycloakInstance = new Keycloak(this.getKeycloakConfig());
        }
        return this.keycloakInstance;
    }

    async initKeycloak(redirectPath: string = '/'): Promise<boolean> {
        try {
            const kc = this.getKeycloakInstance();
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
                checkLoginIframe: false, // Disable iframe check for now to avoid issues in dev
            };

            const authenticated = await kc.init(initOptions as any);

            if (authenticated) {
                this.updateSession(kc);
                this.startTokenRefresh(kc);
            }

            return authenticated;
        } catch (error) {
            console.error('Keycloak init error:', error);
            this.removeSession();
            return false;
        }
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

    logout() {
        if (this.keycloakInstance) {
            this.keycloakInstance.logout({
                redirectUri: window.location.origin
            });
            this.removeSession();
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
