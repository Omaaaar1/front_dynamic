// Base de données simple pour stocker les résultats des élèves
class StudentDatabase {
  constructor() {
    // Vérifier si nous sommes côté client
    if (typeof window !== 'undefined') {
      this.results = JSON.parse(localStorage.getItem('studentResults') || '{}');
      this.students = JSON.parse(localStorage.getItem('students') || '{}');
    } else {
      this.results = {};
      this.students = {};
    }
  }

  // Sauvegarder les données dans localStorage
  save() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('studentResults', JSON.stringify(this.results));
      localStorage.setItem('students', JSON.stringify(this.students));
    }
  }

  // Ajouter un résultat d'exercice ou de quiz
  addResult(studentId, result) {
    if (!this.results[studentId]) {
      this.results[studentId] = [];
    }

    const resultEntry = {
      id: Date.now(),
      type: result.gameType,
      score: result.score,
      maxScore: result.maxScore,
      percentage: Math.round((result.score / result.maxScore) * 100),
      date: new Date().toISOString(),
      timestamp: Date.now()
    };

    this.results[studentId].push(resultEntry);
    this.save();
    
    return resultEntry;
  }

  // Obtenir tous les résultats d'un élève
  getStudentResults(studentId) {
    return this.results[studentId] || [];
  }

  // Obtenir les résultats récents d'un élève (derniers 10)
  getRecentResults(studentId, limit = 10) {
    const results = this.getStudentResults(studentId);
    return results
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
  }

  // Obtenir les statistiques d'un élève
  getStudentStats(studentId) {
    const results = this.getStudentResults(studentId);
    
    if (results.length === 0) {
      return {
        totalTests: 0,
        averageScore: 0,
        bestScore: 0,
        recentAverage: 0,
        improvement: 0
      };
    }

    const totalTests = results.length;
    const averageScore = Math.round(
      results.reduce((sum, result) => sum + result.percentage, 0) / totalTests
    );
    const bestScore = Math.max(...results.map(r => r.percentage));
    
    // Moyenne des 5 derniers résultats
    const recentResults = results
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 5);
    const recentAverage = recentResults.length > 0 
      ? Math.round(recentResults.reduce((sum, result) => sum + result.percentage, 0) / recentResults.length)
      : 0;

    // Calcul de l'amélioration (comparaison des 5 premiers vs 5 derniers)
    let improvement = 0;
    if (results.length >= 10) {
      const oldResults = results
        .sort((a, b) => a.timestamp - b.timestamp)
        .slice(0, 5);
      const oldAverage = oldResults.reduce((sum, result) => sum + result.percentage, 0) / 5;
      improvement = Math.round(recentAverage - oldAverage);
    }

    return {
      totalTests,
      averageScore,
      bestScore,
      recentAverage,
      improvement
    };
  }

  // Obtenir les résultats par type d'activité
  getResultsByType(studentId, type) {
    const results = this.getStudentResults(studentId);
    return results.filter(result => result.type.includes(type));
  }

  // Obtenir tous les élèves avec leurs résultats récents (pour le tableau de bord des parents)
  getAllStudentsWithResults() {
    const studentsWithResults = {};
    
    Object.keys(this.results).forEach(studentId => {
      const recentResults = this.getRecentResults(studentId, 5);
      const stats = this.getStudentStats(studentId);
      
      studentsWithResults[studentId] = {
        recentResults,
        stats,
        lastActivity: recentResults.length > 0 ? recentResults[0].date : null
      };
    });

    return studentsWithResults;
  }

  // Enregistrer les informations d'un élève
  registerStudent(studentId, studentInfo) {
    this.students[studentId] = {
      ...studentInfo,
      registeredAt: new Date().toISOString()
    };
    this.save();
  }

  // Obtenir les informations d'un élève
  getStudent(studentId) {
    return this.students[studentId] || null;
  }

  // Obtenir tous les élèves
  getAllStudents() {
    return this.students;
  }

  // Supprimer tous les résultats d'un élève
  clearStudentResults(studentId) {
    delete this.results[studentId];
    this.save();
  }

  // Exporter les données
  exportData() {
    return {
      results: this.results,
      students: this.students,
      exportedAt: new Date().toISOString()
    };
  }

  // Importer les données
  importData(data) {
    if (data.results) this.results = data.results;
    if (data.students) this.students = data.students;
    this.save();
  }
}

// Instance globale de la base de données
const studentDB = new StudentDatabase();

export default studentDB;

