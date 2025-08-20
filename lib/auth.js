// Système d'authentification adapté pour le backend MySQL
import { getApiClient } from './api.js';

class AuthManager {
  constructor() {
    this.user = null;
    this.token = null;
    this.apiClient = getApiClient();
  }

  // Initialiser l'authentification depuis le localStorage
  init() {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      const user = localStorage.getItem('auth_user');
      
      if (token && user) {
        this.token = token;
        this.user = JSON.parse(user);
        this.apiClient.setToken(token);
      }
    }
  }

  // Connexion
  async login(credentials) {
    try {
      const response = await this.apiClient.login(credentials);
      
      this.user = response;
      this.token = response.token;
      
      // Sauvegarder dans le localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', this.token);
        localStorage.setItem('auth_user', JSON.stringify(this.user));
      }
      
      return response;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw error;
    }
  }

  // Inscription
  async register(userData) {
    try {
      const response = await this.apiClient.register(userData);
      
      this.user = response.user;
      this.token = response.token;
      
      // Sauvegarder dans le localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', this.token);
        localStorage.setItem('auth_user', JSON.stringify(this.user));
      }
      
      return response;
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      throw error;
    }
  }

  // Déconnexion
  logout() {
    this.user = null;
    this.token = null;
    this.apiClient.logout();
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
    }
  }

  // Vérifier si l'utilisateur est connecté
  isAuthenticated() {
    return !!(this.user && this.token);
  }

  // Obtenir l'utilisateur actuel
  getCurrentUser() {
    return this.user;
  }

  // Obtenir le token actuel
  getToken() {
    return this.token;
  }

  // Vérifier le rôle de l'utilisateur
  hasRole(role) {
    return this.user && this.user.role === role;
  }

  // Mettre à jour les informations utilisateur
  updateUser(userData) {
    if (this.user) {
      this.user = { ...this.user, ...userData };
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_user', JSON.stringify(this.user));
      }
    }
  }

  // Adapter les noms de champs pour la compatibilité
  adaptUserData(user) {
    if (!user) return null;
    
    return {
      ...user,
      // Compatibilité avec l'ancien format
      firstName: user.first_name || user.firstName,
      lastName: user.last_name || user.lastName,
      teacherId: user.teacher_id || user.teacherId,
      className: user.class_name || user.className,
      // Garder aussi les nouveaux noms
      first_name: user.first_name || user.firstName,
      last_name: user.last_name || user.lastName,
      teacher_id: user.teacher_id || user.teacherId,
      class_name: user.class_name || user.className,
    };
  }
}

// Instance globale du gestionnaire d'authentification
let authInstance = null;

export function getAuthManager() {
  if (!authInstance) {
    authInstance = new AuthManager();
    authInstance.init();
  }
  return authInstance;
}

export default AuthManager;

