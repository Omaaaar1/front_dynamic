const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

class Database {
  constructor() {
    const dbPath = path.join(process.cwd(), 'mathplatform.db');
    this.db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Erreur lors de l\'ouverture de la base de données:', err);
      } else {
        console.log('Connexion à la base de données SQLite réussie');
        this.initTables();
      }
    });
  }

  initTables() {
    // Table des utilisateurs
    this.db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT CHECK(role IN ('student', 'teacher', 'parent', 'admin')),
        firstName TEXT,
        lastName TEXT,
        language TEXT DEFAULT 'fr',
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Table des étudiants (informations supplémentaires)
    this.db.run(`
      CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        userId INTEGER,
        grade TEXT,
        gender TEXT CHECK(gender IN ('boy', 'girl')),
        familySituation TEXT,
        personalSituation TEXT,
        FOREIGN KEY (userId) REFERENCES users (id)
      )
    `);

    // Table des professeurs (informations supplémentaires)
    this.db.run(`
      CREATE TABLE IF NOT EXISTS teachers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        userId INTEGER,
        subject TEXT,
        classes TEXT,
        FOREIGN KEY (userId) REFERENCES users (id)
      )
    `);

    // Table des parents (informations supplémentaires)
    this.db.run(`
      CREATE TABLE IF NOT EXISTS parents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        userId INTEGER,
        phone TEXT,
        children TEXT,
        FOREIGN KEY (userId) REFERENCES users (id)
      )
    `);

    // Table des résultats de jeux
    this.db.run(`
      CREATE TABLE IF NOT EXISTS game_results (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        studentId INTEGER,
        gameType TEXT,
        score INTEGER,
        maxScore INTEGER,
        percentage REAL,
        date DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (studentId) REFERENCES students (id)
      )
    `);

    // Table des exercices personnalisés
    this.db.run(`
      CREATE TABLE IF NOT EXISTS custom_exercises (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        description TEXT,
        grade TEXT,
        type TEXT CHECK(type IN ('exercise', 'quiz')),
        questions TEXT,
        createdBy INTEGER,
        isActive BOOLEAN DEFAULT 1,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (createdBy) REFERENCES users (id)
      )
    `);

    // Créer un utilisateur admin par défaut
    this.createDefaultAdmin();
  }

  async createDefaultAdmin() {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    this.db.run(`
      INSERT OR IGNORE INTO users (email, password, role, firstName, lastName)
      VALUES ('admin@einsteineur.com', ?, 'admin', 'Admin', 'System')
    `, [hashedPassword]);
  }

  // Méthodes pour les utilisateurs
  async createUser(userData) {
    const { email, password, role, firstName, lastName, language = 'fr' } = userData;
    const hashedPassword = await bcrypt.hash(password, 10);

    return new Promise((resolve, reject) => {
      this.db.run(`
        INSERT INTO users (email, password, role, firstName, lastName, language)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [email, hashedPassword, role, firstName, lastName, language], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, ...userData });
        }
      });
    });
  }

  async getUserByEmail(email) {
    return new Promise((resolve, reject) => {
      this.db.get(`
        SELECT * FROM users WHERE email = ?
      `, [email], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  async getUserById(id) {
    return new Promise((resolve, reject) => {
      this.db.get(`
        SELECT * FROM users WHERE id = ?
      `, [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  // Méthodes pour les étudiants
  async createStudent(userId, studentData) {
    const { grade, gender, familySituation, personalSituation } = studentData;
    
    return new Promise((resolve, reject) => {
      this.db.run(`
        INSERT INTO students (userId, grade, gender, familySituation, personalSituation)
        VALUES (?, ?, ?, ?, ?)
      `, [userId, grade, gender, familySituation, JSON.stringify(personalSituation)], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, userId, ...studentData });
        }
      });
    });
  }

  async getStudentByUserId(userId) {
    return new Promise((resolve, reject) => {
      this.db.get(`
        SELECT s.*, u.firstName, u.lastName, u.language, u.email
        FROM students s
        JOIN users u ON s.userId = u.id
        WHERE s.userId = ?
      `, [userId], (err, row) => {
        if (err) {
          reject(err);
        } else {
          if (row && row.personalSituation) {
            row.personalSituation = JSON.parse(row.personalSituation);
          }
          resolve(row);
        }
      });
    });
  }

  // Méthodes pour les professeurs
  async createTeacher(userId, teacherData) {
    const { subject, classes } = teacherData;
    
    return new Promise((resolve, reject) => {
      this.db.run(`
        INSERT INTO teachers (userId, subject, classes)
        VALUES (?, ?, ?)
      `, [userId, subject, JSON.stringify(classes)], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, userId, ...teacherData });
        }
      });
    });
  }

  async getTeacherByUserId(userId) {
    return new Promise((resolve, reject) => {
      this.db.get(`
        SELECT t.*, u.firstName, u.lastName, u.language, u.email
        FROM teachers t
        JOIN users u ON t.userId = u.id
        WHERE t.userId = ?
      `, [userId], (err, row) => {
        if (err) {
          reject(err);
        } else {
          if (row && row.classes) {
            row.classes = JSON.parse(row.classes);
          }
          resolve(row);
        }
      });
    });
  }

  // Méthodes pour les parents
  async createParent(userId, parentData) {
    const { phone, children } = parentData;
    
    return new Promise((resolve, reject) => {
      this.db.run(`
        INSERT INTO parents (userId, phone, children)
        VALUES (?, ?, ?)
      `, [userId, phone, JSON.stringify(children)], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, userId, ...parentData });
        }
      });
    });
  }

  async getParentByUserId(userId) {
    return new Promise((resolve, reject) => {
      this.db.get(`
        SELECT p.*, u.firstName, u.lastName, u.language, u.email
        FROM parents p
        JOIN users u ON p.userId = u.id
        WHERE p.userId = ?
      `, [userId], (err, row) => {
        if (err) {
          reject(err);
        } else {
          if (row && row.children) {
            row.children = JSON.parse(row.children);
          }
          resolve(row);
        }
      });
    });
  }

  // Méthodes pour les résultats de jeux
  async addGameResult(studentId, resultData) {
    const { gameType, score, maxScore } = resultData;
    const percentage = (score / maxScore) * 100;

    return new Promise((resolve, reject) => {
      this.db.run(`
        INSERT INTO game_results (studentId, gameType, score, maxScore, percentage)
        VALUES (?, ?, ?, ?, ?)
      `, [studentId, gameType, score, maxScore, percentage], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, studentId, ...resultData, percentage });
        }
      });
    });
  }

  async getStudentResults(studentId) {
    return new Promise((resolve, reject) => {
      this.db.all(`
        SELECT * FROM game_results 
        WHERE studentId = ? 
        ORDER BY date DESC
      `, [studentId], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  // Méthodes pour les exercices personnalisés
  async createCustomExercise(exerciseData) {
    const { title, description, grade, type, questions, createdBy } = exerciseData;

    return new Promise((resolve, reject) => {
      this.db.run(`
        INSERT INTO custom_exercises (title, description, grade, type, questions, createdBy)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [title, description, grade, type, JSON.stringify(questions), createdBy], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, ...exerciseData });
        }
      });
    });
  }

  async getAllCustomExercises() {
    return new Promise((resolve, reject) => {
      this.db.all(`
        SELECT ce.*, u.firstName, u.lastName
        FROM custom_exercises ce
        JOIN users u ON ce.createdBy = u.id
        WHERE ce.isActive = 1
        ORDER BY ce.createdAt DESC
      `, [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          const exercises = rows.map(row => ({
            ...row,
            questions: JSON.parse(row.questions)
          }));
          resolve(exercises);
        }
      });
    });
  }

  // Fermer la connexion à la base de données
  close() {
    this.db.close((err) => {
      if (err) {
        console.error('Erreur lors de la fermeture de la base de données:', err);
      } else {
        console.log('Connexion à la base de données fermée');
      }
    });
  }
}

// Instance globale de la base de données
let dbInstance = null;

function getDatabase() {
  if (!dbInstance) {
    dbInstance = new Database();
  }
  return dbInstance;
}

module.exports = { Database, getDatabase };

