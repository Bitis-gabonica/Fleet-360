import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Vérifier si l'utilisateur est déjà connecté au chargement
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      
      // Simulation d'une API - remplacez par votre vraie API
      const response = await simulateLoginAPI(email, password);
      
      if (response.success) {
        const { user: userData, token } = response;
        
        // Stocker les données d'authentification
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(userData));
        
        setUser(userData);
        
        // Redirection vers le dashboard après connexion
        navigate('/dashboard');
        
        return { success: true };
      } else {
        return { success: false, error: response.error };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Une erreur est survenue lors de la connexion' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
    navigate('/login');
  };

  const forgotPassword = async (email) => {
    try {
      // Simulation d'une API de récupération de mot de passe
      await simulateForgotPasswordAPI(email);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Erreur lors de l\'envoi de l\'email' };
    }
  };

  // Simulation d'API - remplacez par vos vraies API
  const simulateLoginAPI = async (email, password) => {
    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Logique de connexion simulée
    if (email === 'admin@admin.com' && password === 'admin') {
      return {
        success: true,
        user: {
          id: 1,
          email: 'admin@admin.com',
          nom: 'Administrateur',
          role: 'admin',
          avatar: null
        },
        token: 'fake-jwt-token-admin'
      };
    } else if (email === 'client@client.com' && password === 'client') {
      return {
        success: true,
        user: {
          id: 2,
          email: 'client@client.com',
          nom: 'Client Test',
          role: 'client',
          avatar: null
        },
        token: 'fake-jwt-token-client'
      };
    } else {
      return {
        success: false,
        error: 'Email ou mot de passe incorrect'
      };
    }
  };

  const simulateForgotPasswordAPI = async (email) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
  };

  const value = {
    user,
    loading,
    login,
    logout,
    forgotPassword,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isClient: user?.role === 'client'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 