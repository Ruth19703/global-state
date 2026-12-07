
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { useDispatch } from "react-redux";
import { sessionEnded } from "../app/sessionActions";

const AuthContext = createContext(null);

const STORAGE_KEY = "rwando-user-session";

function getStoredUser() {
  try {
    const storedUser = localStorage.getItem(STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const dispatch = useDispatch();

  const login = useCallback((name, email) => {
    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
    };

    setUser(newUser);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newUser)
      );
    } catch {
      // Keep the current session if storage is unavailable.
    }

    return newUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Continue logout even if storage is unavailable.
    }

    dispatch(sessionEnded());
  }, [dispatch]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout]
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
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
