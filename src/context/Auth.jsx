import { createContext, useContext, useEffect, useState } from 'react';

const AuthCtx = createContext(null);

// Auth fake/simulado só para o protótipo.
// - O login vira opcional: sem a tela de Login, tratamos tudo como visitante.
// - "assinante" vira true quando o Stripe volta com ?paid=1 no perfil
//   (ou quando a rota /success é visitada no modo completo).
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => localStorage.getItem('demo_user') || null);
  const [subscribed, setSubscribed] = useState(
    () => localStorage.getItem('demo_subscribed') === 'true'
  );

  const login = (email) => {
    localStorage.setItem('demo_user', email);
    setUser(email);
  };
  const logout = () => {
    localStorage.removeItem('demo_user');
    setUser(null);
  };
  const subscribe = () => {
    localStorage.setItem('demo_subscribed', 'true');
    setSubscribed(true);
  };
  const clearSubscription = () => {
    localStorage.removeItem('demo_subscribed');
    setSubscribed(false);
  };

  // Retorno do Stripe no modo tela única: /?paid=1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('paid') === '1') {
      subscribe();
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  return (
    <AuthCtx.Provider
      value={{ user, login, logout, subscribed, subscribe, clearSubscription }}
    >
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
