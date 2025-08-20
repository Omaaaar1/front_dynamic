// Hooks React pour l'authentification et les API
import { useState, useEffect, useCallback } from 'react';
import { getAuthManager } from './auth.js';
import { getApiClient } from './api.js';

// Hook pour l'authentification
export function useAuth() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const authManager = getAuthManager();

  useEffect(() => {
    const currentUser = authManager.getCurrentUser();
    if (currentUser) {
      setUser(authManager.adaptUserData(currentUser));
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (credentials) => {
    setIsLoading(true);
    try {
      const response = await authManager.login(credentials);
      const adaptedUser = authManager.adaptUserData(response);
      setUser(adaptedUser);
      setIsAuthenticated(true);
      return adaptedUser;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (userData) => {
    setIsLoading(true);
    try {
      const response = await authManager.register(userData);
      const adaptedUser = authManager.adaptUserData(response.user);
      setUser(adaptedUser);
      setIsAuthenticated(true);
      return adaptedUser;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authManager.logout();
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
    hasRole: (role) => user && user.role === role,
  };
}

// Hook pour les résultats
export function useResults() {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const apiClient = getApiClient();

  const saveResult = useCallback(async (resultData) => {
    setIsLoading(true);
    setError(null);
    try {
      // Adapter les données pour le backend MySQL
      const adaptedData = {
        student_id: resultData.studentId,
        game_type: resultData.gameType,
        score: resultData.score,
        max_score: resultData.maxScore,
        session_id: resultData.sessionId,
        exercise_id: resultData.exerciseId,
        meta_data: resultData.metaData,
      };
      
      const result = await apiClient.saveResult(adaptedData);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchResults = useCallback(async (studentId = null) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiClient.getMyResults(studentId);
      setResults(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    results,
    isLoading,
    error,
    saveResult,
    fetchResults,
  };
}

// Hook pour les exercices
export function useExercises() {
  const [exercises, setExercises] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const apiClient = getApiClient();

  const createExercise = useCallback(async (exerciseData) => {
    setIsLoading(true);
    setError(null);
    try {
      const exercise = await apiClient.createExercise(exerciseData);
      setExercises(prev => [exercise, ...prev]);
      return exercise;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchExercises = useCallback(async (filters = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiClient.getExercises(filters);
      setExercises(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getExerciseById = useCallback(async (id) => {
    setIsLoading(true);
    setError(null);
    try {
      const exercise = await apiClient.getExerciseById(id);
      return exercise;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    exercises,
    isLoading,
    error,
    createExercise,
    fetchExercises,
    getExerciseById,
  };
}

// Hook pour les sessions
export function useSessions() {
  const [currentSession, setCurrentSession] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const apiClient = getApiClient();

  const startSession = useCallback(async (sessionData) => {
    setIsLoading(true);
    setError(null);
    try {
      // Adapter les données pour le backend MySQL
      const adaptedData = {
        game_type: sessionData.gameType,
        student_id: sessionData.studentId,
      };
      
      const session = await apiClient.startSession(adaptedData);
      setCurrentSession(session);
      return session;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const stopSession = useCallback(async (sessionId) => {
    setIsLoading(true);
    setError(null);
    try {
      const session = await apiClient.stopSession(sessionId);
      setCurrentSession(null);
      return session;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    currentSession,
    isLoading,
    error,
    startSession,
    stopSession,
  };
}

// Hook pour les données des professeurs
export function useTeacherData() {
  const [studentsResults, setStudentsResults] = useState([]);
  const [currentlyPlaying, setCurrentlyPlaying] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const apiClient = getApiClient();

  const fetchStudentsResults = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiClient.getStudentsResults();
      setStudentsResults(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchCurrentlyPlaying = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiClient.getCurrentlyPlaying();
      setCurrentlyPlaying(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchLeaderboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiClient.getLeaderboard();
      setLeaderboard(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchCourses = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiClient.getCourses();
      setCourses(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    studentsResults,
    currentlyPlaying,
    leaderboard,
    courses,
    isLoading,
    error,
    fetchStudentsResults,
    fetchCurrentlyPlaying,
    fetchLeaderboard,
    fetchCourses,
  };
}

// Hook pour les données des parents
export function useParentData() {
  const [childrenData, setChildrenData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const apiClient = getApiClient();

  const fetchChildrenWithResults = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiClient.getChildrenWithResults();
      setChildrenData(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    childrenData,
    isLoading,
    error,
    fetchChildrenWithResults,
  };
}

