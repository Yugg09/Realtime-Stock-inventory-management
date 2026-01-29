"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import Cookies from "js-cookie";

interface User {
  id: string;
  name?: string;
  email: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const PUBLIC_USER: User = {
  id: "000000000000000000000000",
  name: "Guest",
  email: "guest@local",
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Public site mode: treat all visitors as a "Guest" user.
  const [isLoggedIn] = useState(true);
  const [user] = useState<User>(PUBLIC_USER);

  const login = async (_email: string, _password: string) => {
    // No-op: authentication not required to use the site.
    return;
  };

  const logout = async () => {
    // In public mode, "logout" just clears any existing session cookie.
    Cookies.remove("session_id");
  };

  const value = useMemo(
    () => ({ isLoggedIn, user, login, logout }),
    [isLoggedIn, user]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
