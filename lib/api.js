// Client API pour communiquer avec le backend MySQL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = null;
  }

  setToken(token) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  }

  getToken() {
    if (this.token) return this.token;
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token');
    }
    return null;
  }

  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getToken();

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Méthodes d'authentification
  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: userData,
    });
  }

  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: credentials,
    });
    
    if (response.token) {
      this.setToken(response.token);
    }
    
    return response;
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  logout() {
    this.clearToken();
  }

  // Méthodes pour les résultats
  async saveResult(resultData) {
    return this.request('/results', {
      method: 'POST',
      body: resultData,
    });
  }

  async getMyResults(studentId = null) {
    const query = studentId ? `?student_id=${studentId}` : '';
    return this.request(`/results${query}`);
  }

  // Méthodes pour les exercices
  async createExercise(exerciseData) {
    return this.request('/exercises', {
      method: 'POST',
      body: exerciseData,
    });
  }

  async getExercises(filters = {}) {
    const query = new URLSearchParams(filters).toString();
    const endpoint = query ? `/exercises?${query}` : '/exercises';
    return this.request(endpoint);
  }

  async getExerciseById(id) {
    return this.request(`/exercises/${id}`);
  }

  // Méthodes pour les sessions
  async startSession(sessionData) {
    return this.request('/sessions/start', {
      method: 'POST',
      body: sessionData,
    });
  }

  async stopSession(sessionId) {
    return this.request('/sessions/stop', {
      method: 'POST',
      body: { session_id: sessionId },
    });
  }

  // Méthodes pour les parents
  async getChildrenWithResults() {
    return this.request('/parent/children');
  }

  // Méthodes pour les professeurs
  async getStudentsResults() {
    return this.request('/teacher/students-results');
  }

  async getCurrentlyPlaying() {
    return this.request('/teacher/currently-playing');
  }

  async getLeaderboard() {
    return this.request('/teacher/leaderboard');
  }

  async getCourses() {
    return this.request('/teacher/courses');
  }

  async createCourse(courseData) {
    return this.request('/teacher/courses', {
      method: 'POST',
      body: courseData,
    });
  }

  async updateCourse(id, courseData) {
    return this.request(`/teacher/courses/${id}`, {
      method: 'PUT',
      body: courseData,
    });
  }

  async deleteCourse(id) {
    return this.request(`/teacher/courses/${id}`, {
      method: 'DELETE',
    });
  }

  // Méthodes pour les corrections
  async submitCorrection(correctionData) {
    return this.request('/corrections', {
      method: 'POST',
      body: correctionData,
    });
  }

  // Méthodes pour les administrateurs
  async getAllResults() {
    return this.request('/admin/all-results');
  }

  async getAllCourses() {
    return this.request('/admin/courses');
  }
}

// Instance globale du client API
let apiInstance = null;

export function getApiClient() {
  if (!apiInstance) {
    apiInstance = new ApiClient();
  }
  return apiInstance;
}

export default ApiClient;

