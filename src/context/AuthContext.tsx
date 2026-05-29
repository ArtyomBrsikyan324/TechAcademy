import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { apiRequest } from '../lib/api';
import type { AuthUser } from '../types/auth';

type LoginPayload = {
  email: string;
  password: string;
};

type SignupPayload = {
  name: string;
  email: string;
  password: string;
};

type UpdateProfilePayload = {
  name: string;
  email: string;
};

type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  signup: (payload: SignupPayload) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  syncUser: (nextUser: AuthUser) => void;
  updateProfile: (
    payload: UpdateProfilePayload
  ) => Promise<string>;
  changePassword: (
    payload: ChangePasswordPayload
  ) => Promise<string>;
};

const AuthContext = createContext<
  AuthContextValue | undefined
>(undefined);

const AUTH_STORAGE_KEY = 'techacademy-auth';

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(
    null
  );

  const [token, setToken] = useState<string | null>(
    null
  );

  const [isLoading, setIsLoading] = useState(true);

  const persistAuth = useCallback(
    (nextToken: string, nextUser: AuthUser) => {
      setToken(nextToken);
      setUser(nextUser);

      localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify({
          token: nextToken,
          user: nextUser,
        })
      );
    },
    []
  );

  const clearAuth = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const syncUser = useCallback(
    (nextUser: AuthUser) => {
      if (!token) {
        setUser(nextUser);
        return;
      }

      persistAuth(token, nextUser);
    },
    [persistAuth, token]
  );

  useEffect(() => {
    const savedValue = localStorage.getItem(
      AUTH_STORAGE_KEY
    );

    if (!savedValue) {
      setIsLoading(false);
      return;
    }

    try {
      const parsed = JSON.parse(savedValue) as {
        token: string;
        user: AuthUser;
      };

      setToken(parsed.token);
      setUser(parsed.user);
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(
    async (payload: LoginPayload) => {
      const users = await apiRequest<AuthUser[]>(
        '/users'
      );

      const foundUser = users.find(
        (user) =>
          user.email === payload.email &&
          user.password === payload.password
      );

      if (!foundUser) {
        throw new Error(
          'Invalid email or password'
        );
      }

      persistAuth('demo-token', foundUser);
    },
    [persistAuth]
  );

  const signup = useCallback(
    async (payload: SignupPayload) => {
      const newUser =
        await apiRequest<AuthUser>('/users', {
          method: 'POST',
          body: JSON.stringify(payload),
        });

      persistAuth('demo-token', newUser);
    },
    [persistAuth]
  );

  const refreshUser = useCallback(async () => {
    return;
  }, []);

  const updateProfile = useCallback(
    async (_payload: UpdateProfilePayload) => {
      return 'Profile updated';
    },
    []
  );

  const changePassword = useCallback(
    async (_payload: ChangePasswordPayload) => {
      return 'Password updated';
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      signup,
      logout: clearAuth,
      refreshUser,
      syncUser,
      updateProfile,
      changePassword,
    }),
    [
      changePassword,
      clearAuth,
      isLoading,
      login,
      refreshUser,
      signup,
      syncUser,
      token,
      updateProfile,
      user,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within AuthProvider'
    );
  }

  return context;
}