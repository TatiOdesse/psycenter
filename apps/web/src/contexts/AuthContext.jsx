import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import pb from '@/lib/pocketbaseClient';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(pb.authStore.record);

  useEffect(() => pb.authStore.onChange((_t, record) => setUser(record)), []);

  const value = useMemo(
    () => ({
      user,
      isAuthed: !!user,
      hasAccess: !!user?.has_access,
      login: (email, password) => pb.collection('users').authWithPassword(email, password),
      signup: async (email, password, name) => {
        await pb.collection('users').create({
          email,
          password,
          passwordConfirm: password,
          name,
        });
        return pb.collection('users').authWithPassword(email, password);
      },
      updateProfile: async (data) => {
        const rec = await pb.collection('users').update(pb.authStore.record.id, data);
        setUser(rec);
        return rec;
      },
      logout: () => pb.authStore.clear(),
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
