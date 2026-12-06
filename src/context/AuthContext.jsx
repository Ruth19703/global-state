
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

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const dispatch = useDispatch();

  const login = useCallback((name, email) => {
    const newUser = {
      name: name.trim(),
      email: email.trim(),
    };

    setUser(newUser);

    return newUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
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
