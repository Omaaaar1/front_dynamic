"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, GraduationCap, Globe, Heart, BookOpen, Baby, Users, AlertCircle } from "lucide-react"
import Dashboard from "../dashboard"
import TeacherDashboard from "../teacher-dashboard"
import AdminDashboard from "../admin-dashboard"
import ParentDashboard from "../parent-dashboard"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
  gender: "boy" | "girl"
  familySituation: "both_parents" | "single_parent" | "guardian" | "other"
  parentIds: string[]
  personalSituation: {
    hasLostParent: boolean
    hasLostSibling: boolean
    hasLostGrandparent: boolean
    hasChronicIllness: boolean
    hasLearningDifficulties: boolean
    hasEmotionalSupport: boolean
    livesWithExtendedFamily: boolean
    hasFinancialDifficulties: boolean
    hasLanguageBarriers: boolean
    needsSpecialAttention: boolean
    additionalNotes: string
  }
}

interface Teacher {
  id: string
  firstName: string
  lastName: string
  email: string
  password: string
  subject: string
  language: "fr" | "ar"
  classes: string[]
}

interface Parent {
  id: string
  firstName: string
  lastName: string
  email: string
  password: string
  children: string[]
  language: "fr" | "ar"
  phone: string
}

interface GameResult {
  studentId: string
  studentName: string
  gameType: string
  score: number
  maxScore: number
  date: string
  grade: string
}

interface CustomExercise {
  id: string
  title: string
  description: string
  grade: string
  type: "exercise" | "quiz"
  questions: any[]
  createdBy: string
  createdAt: string
  isActive: boolean
}

type UserRole = "student" | "teacher" | "parent" | "admin"

interface AuthUser {
  id: string
  role: UserRole
  data: Student | Teacher | Parent
}

export default function Home() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null)
  const [gameResults, setGameResults] = useState<GameResult[]>([])
  const [customExercises, setCustomExercises] = useState<CustomExercise[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [parents, setParents] = useState<Parent[]>([])
  const [showAuth, setShowAuth] = useState(true)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")
  const [selectedRole, setSelectedRole] = useState<UserRole>("student")
  const [isAdmin, setIsAdmin] = useState(false)
  const [adminPassword, setAdminPassword] = useState("")
  const [showAdminLogin, setShowAdminLogin] = useState(false)

  // Form states
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
    role: "student" as UserRole,
  })

  const [studentForm, setStudentForm] = useState<Partial<Student>>({
    firstName: "",
    lastName: "",
    grade: "",
    language: "fr",
    gender: "boy",
    familySituation: "both_parents",
    parentIds: [],
    personalSituation: {
      hasLostParent: false,
      hasLostSibling: false,
      hasLostGrandparent: false,
      hasChronicIllness: false,
      hasLearningDifficulties: false,
      hasEmotionalSupport: false,
      livesWithExtendedFamily: false,
      hasFinancialDifficulties: false,
      hasLanguageBarriers: false,
      needsSpecialAttention: false,
      additionalNotes: "",
    },
  })

  const [teacherForm, setTeacherForm] = useState<Partial<Teacher>>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    subject: "",
    language: "fr",
    classes: [],
  })

  const [parentForm, setParentForm] = useState<Partial<Parent>>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    children: [],
    language: "fr",
    phone: "",
  })

  // Load data from localStorage
  useEffect(() => {
    const savedResults = localStorage.getItem("mathGameResults")
    const savedExercises = localStorage.getItem("customExercises")
    const savedStudents = localStorage.getItem("students")
    const savedTeachers = localStorage.getItem("teachers")
    const savedParents = localStorage.getItem("parents")
    const savedUser = localStorage.getItem("currentUser")

    if (savedResults) setGameResults(JSON.parse(savedResults))
    if (savedExercises) setCustomExercises(JSON.parse(savedExercises))
    if (savedStudents) setStudents(JSON.parse(savedStudents))
    if (savedTeachers) setTeachers(JSON.parse(savedTeachers))
    if (savedParents) setParents(JSON.parse(savedParents))
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser))
      setShowAuth(false)
    }
  }, [])

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem("mathGameResults", JSON.stringify(gameResults))
  }, [gameResults])

  useEffect(() => {
    localStorage.setItem("customExercises", JSON.stringify(customExercises))
  }, [customExercises])

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students))
  }, [students])

  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teachers))
  }, [teachers])

  useEffect(() => {
    localStorage.setItem("parents", JSON.stringify(parents))
  }, [parents])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser))
    }
  }, [currentUser])

  const handleLogin = () => {
    const { email, password, role } = loginForm

    if (role === "student") {
      // Pour les étudiants, on utilise prénom + nom comme identifiant
      const student = students.find(
        (s) => `${s.firstName.toLowerCase()}.${s.lastName.toLowerCase()}` === email.toLowerCase(),
      )
      if (student) {
        setCurrentUser({ id: student.id, role: "student", data: student })
        setShowAuth(false)
      } else {
        alert("Étudiant non trouvé")
      }
    } else if (role === "teacher") {
      const teacher = teachers.find((t) => t.email === email && t.password === password)
      if (teacher) {
        setCurrentUser({ id: teacher.id, role: "teacher", data: teacher })
        setShowAuth(false)
      } else {
        alert("Email ou mot de passe incorrect")
      }
    } else if (role === "parent") {
      const parent = parents.find((p) => p.email === email && p.password === password)
      if (parent) {
        setCurrentUser({ id: parent.id, role: "parent", data: parent })
        setShowAuth(false)
      } else {
        alert("Email ou mot de passe incorrect")
      }
    }
  }

  const handleRegisterStudent = () => {
    if (!studentForm.firstName || !studentForm.lastName || !studentForm.grade) {
      alert("Veuillez remplir tous les champs obligatoires")
      return
    }

    const student: Student = {
      id: Date.now().toString(),
      firstName: studentForm.firstName!,
      lastName: studentForm.lastName!,
      grade: studentForm.grade!,
      language: studentForm.language!,
      gender: studentForm.gender!,
      familySituation: studentForm.familySituation!,
      parentIds: studentForm.parentIds || [],
      personalSituation: studentForm.personalSituation!,
    }

    setStudents((prev) => [...prev, student])
    setCurrentUser({ id: student.id, role: "student", data: student })
    setShowAuth(false)
  }

  const handleRegisterTeacher = () => {
    if (!teacherForm.firstName || !teacherForm.lastName || !teacherForm.email || !teacherForm.password) {
      alert("Veuillez remplir tous les champs obligatoires")
      return
    }

    const teacher: Teacher = {
      id: Date.now().toString(),
      firstName: teacherForm.firstName!,
      lastName: teacherForm.lastName!,
      email: teacherForm.email!,
      password: teacherForm.password!,
      subject: teacherForm.subject || "Mathématiques",
      language: teacherForm.language!,
      classes: teacherForm.classes || [],
    }

    setTeachers((prev) => [...prev, teacher])
    setCurrentUser({ id: teacher.id, role: "teacher", data: teacher })
    setShowAuth(false)
  }

  const handleRegisterParent = () => {
    if (!parentForm.firstName || !parentForm.lastName || !parentForm.email || !parentForm.password) {
      alert("Veuillez remplir tous les champs obligatoires")
      return
    }

    const parent: Parent = {
      id: Date.now().toString(),
      firstName: parentForm.firstName!,
      lastName: parentForm.lastName!,
      email: parentForm.email!,
      password: parentForm.password!,
      children: parentForm.children || [],
      language: parentForm.language!,
      phone: parentForm.phone || "",
    }

    setParents((prev) => [...prev, parent])
    setCurrentUser({ id: parent.id, role: "parent", data: parent })
    setShowAuth(false)
  }

  const handleAddResult = (result: Omit<GameResult, "studentId" | "studentName" | "date" | "grade">) => {
    if (!currentUser || currentUser.role !== "student") return

    const student = currentUser.data as Student
    const newResult: GameResult = {
      ...result,
      studentId: student.id,
      studentName: `${student.firstName} ${student.lastName}`,
      date: new Date().toISOString(),
      grade: student.grade,
    }

    setGameResults((prev) => [...prev, newResult])
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setShowAuth(true)
    setIsAdmin(false)
    localStorage.removeItem("currentUser")
  }

  const handleAdminLogin = () => {
    setShowAdminLogin(true)
  }

  const handleAdminPasswordSubmit = () => {
    if (adminPassword === "admin123") {
      setIsAdmin(true)
      setShowAdminLogin(false)
      setAdminPassword("")
    } else {
      alert("Mot de passe incorrect")
    }
  }

  const handleAddCustomExercise = (exercise: Omit<CustomExercise, "id" | "createdAt">) => {
    const newExercise: CustomExercise = {
      ...exercise,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setCustomExercises((prev) => [...prev, newExercise])
  }

  const handleUpdateCustomExercise = (id: string, updates: Partial<CustomExercise>) => {
    setCustomExercises((prev) => prev.map((exercise) => (exercise.id === id ? { ...exercise, ...updates } : exercise)))
  }

  const handleDeleteCustomExercise = (id: string) => {
    setCustomExercises((prev) => prev.filter((exercise) => exercise.id !== id))
  }

  // Get children results for parent
  const getChildrenResults = (parentId: string) => {
    const parent = parents.find((p) => p.id === parentId)
    if (!parent) return []

    return gameResults.filter((result) => parent.children.includes(result.studentId))
  }

  if (showAdminLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-blue-900">Connexion Administrateur</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="adminPassword">Mot de passe</Label>
              <Input
                id="adminPassword"
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAdminPasswordSubmit()}
              />
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleAdminPasswordSubmit} className="flex-1">
                Se connecter
              </Button>
              <Button variant="outline" onClick={() => setShowAdminLogin(false)} className="flex-1">
                Annuler
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <header className="bg-white shadow-sm border-b border-blue-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl font-bold text-blue-900">Einsteineur - Administration</h1>
              <Button variant="outline" onClick={handleLogout} className="border-red-200 text-red-700 bg-transparent">
                Déconnexion
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AdminDashboard
            gameResults={gameResults}
            customExercises={customExercises}
            students={students}
            teachers={teachers}
            parents={parents}
            onAddCustomExercise={handleAddCustomExercise}
            onUpdateCustomExercise={handleUpdateCustomExercise}
            onDeleteCustomExercise={handleDeleteCustomExercise}
          />
        </main>
      </div>
    )
  }

  if (showAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl">
          <CardHeader>
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
            </div>
            <CardTitle className="text-center text-2xl text-blue-900">Bienvenue sur Einsteineur</CardTitle>
            <p className="text-center text-gray-600">Plateforme d'apprentissage mathématique personnalisée</p>
          </CardHeader>
          <CardContent>
            <Tabs value={authMode} onValueChange={(value) => setAuthMode(value as "login" | "register")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Se connecter</TabsTrigger>
                <TabsTrigger value="register">S'inscrire</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label>Type de compte</Label>
                    <Select
                      value={loginForm.role}
                      onValueChange={(value: UserRole) => setLoginForm({ ...loginForm, role: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-2" />
                            Élève
                          </div>
                        </SelectItem>
                        <SelectItem value="teacher">
                          <div className="flex items-center">
                            <BookOpen className="w-4 h-4 mr-2" />
                            Professeur
                          </div>
                        </SelectItem>
                        <SelectItem value="parent">
                          <div className="flex items-center">
                            <Baby className="w-4 h-4 mr-2" />
                            Parent
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>{loginForm.role === "student" ? "Nom d'utilisateur (prénom.nom)" : "Email"}</Label>
                    <Input
                      type={loginForm.role === "student" ? "text" : "email"}
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                      placeholder={loginForm.role === "student" ? "jean.dupont" : "votre.email@exemple.com"}
                    />
                  </div>

                  {loginForm.role !== "student" && (
                    <div>
                      <Label>Mot de passe</Label>
                      <Input
                        type="password"
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      />
                    </div>
                  )}

                  <Button onClick={handleLogin} className="w-full bg-blue-600 hover:bg-blue-700">
                    Se connecter
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="register" className="space-y-6">
                <div>
                  <Label>Type de compte à créer</Label>
                  <Select value={selectedRole} onValueChange={(value: UserRole) => setSelectedRole(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-2" />
                          Élève
                        </div>
                      </SelectItem>
                      <SelectItem value="teacher">
                        <div className="flex items-center">
                          <BookOpen className="w-4 h-4 mr-2" />
                          Professeur
                        </div>
                      </SelectItem>
                      <SelectItem value="parent">
                        <div className="flex items-center">
                          <Baby className="w-4 h-4 mr-2" />
                          Parent
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {selectedRole === "student" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="flex items-center">
                          <User className="w-4 h-4 mr-2" />
                          Prénom *
                        </Label>
                        <Input
                          id="firstName"
                          value={studentForm.firstName || ""}
                          onChange={(e) => setStudentForm({ ...studentForm, firstName: e.target.value })}
                          placeholder="Entrez le prénom"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Nom *</Label>
                        <Input
                          id="lastName"
                          value={studentForm.lastName || ""}
                          onChange={(e) => setStudentForm({ ...studentForm, lastName: e.target.value })}
                          placeholder="Entrez le nom"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="flex items-center">
                          <GraduationCap className="w-4 h-4 mr-2" />
                          Niveau scolaire *
                        </Label>
                        <Select
                          value={studentForm.grade || ""}
                          onValueChange={(value) => setStudentForm({ ...studentForm, grade: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Choisir le niveau" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1ère année</SelectItem>
                            <SelectItem value="2">2ème année</SelectItem>
                            <SelectItem value="3">3ème année</SelectItem>
                            <SelectItem value="4">4ème année</SelectItem>
                            <SelectItem value="5">5ème année</SelectItem>
                            <SelectItem value="6">6ème année</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="flex items-center">
                          <Globe className="w-4 h-4 mr-2" />
                          Langue
                        </Label>
                        <Select
                          value={studentForm.language || "fr"}
                          onValueChange={(value: "fr" | "ar") => setStudentForm({ ...studentForm, language: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fr">Français</SelectItem>
                            <SelectItem value="ar">العربية</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Genre</Label>
                        <Select
                          value={studentForm.gender || "boy"}
                          onValueChange={(value: "boy" | "girl") => setStudentForm({ ...studentForm, gender: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="boy">Garçon</SelectItem>
                            <SelectItem value="girl">Fille</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label className="flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        Situation familiale
                      </Label>
                      <Select
                        value={studentForm.familySituation || "both_parents"}
                        onValueChange={(value: "both_parents" | "single_parent" | "guardian" | "other") =>
                          setStudentForm({ ...studentForm, familySituation: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="both_parents">Vit avec les deux parents</SelectItem>
                          <SelectItem value="single_parent">Parent unique</SelectItem>
                          <SelectItem value="guardian">Tuteur/Tutrice</SelectItem>
                          <SelectItem value="other">Autre</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Situation personnelle */}
                    <div className="space-y-4">
                      <Label className="flex items-center text-base font-medium">
                        <Heart className="w-4 h-4 mr-2" />
                        Situation personnelle (optionnel)
                      </Label>
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <AlertCircle className="w-4 h-4 text-yellow-600 mr-2" />
                          <span className="text-sm text-yellow-800">
                            Ces informations nous aident à personnaliser l'expérience d'apprentissage
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <h4 className="font-medium text-gray-900">Situation familiale</h4>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="hasLostParent"
                                checked={studentForm.personalSituation?.hasLostParent || false}
                                onCheckedChange={(checked) =>
                                  setStudentForm({
                                    ...studentForm,
                                    personalSituation: {
                                      ...studentForm.personalSituation!,
                                      hasLostParent: checked as boolean,
                                    },
                                  })
                                }
                              />
                              <Label htmlFor="hasLostParent" className="text-sm">
                                A perdu un parent
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="hasLostSibling"
                                checked={studentForm.personalSituation?.hasLostSibling || false}
                                onCheckedChange={(checked) =>
                                  setStudentForm({
                                    ...studentForm,
                                    personalSituation: {
                                      ...studentForm.personalSituation!,
                                      hasLostSibling: checked as boolean,
                                    },
                                  })
                                }
                              />
                              <Label htmlFor="hasLostSibling" className="text-sm">
                                A perdu un frère/sœur
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="hasLostGrandparent"
                                checked={studentForm.personalSituation?.hasLostGrandparent || false}
                                onCheckedChange={(checked) =>
                                  setStudentForm({
                                    ...studentForm,
                                    personalSituation: {
                                      ...studentForm.personalSituation!,
                                      hasLostGrandparent: checked as boolean,
                                    },
                                  })
                                }
                              />
                              <Label htmlFor="hasLostGrandparent" className="text-sm">
                                A perdu un grand-parent
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="livesWithExtendedFamily"
                                checked={studentForm.personalSituation?.livesWithExtendedFamily || false}
                                onCheckedChange={(checked) =>
                                  setStudentForm({
                                    ...studentForm,
                                    personalSituation: {
                                      ...studentForm.personalSituation!,
                                      livesWithExtendedFamily: checked as boolean,
                                    },
                                  })
                                }
                              />
                              <Label htmlFor="livesWithExtendedFamily" className="text-sm">
                                Vit avec la famille élargie
                              </Label>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-medium text-gray-900">Besoins spéciaux</h4>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="hasChronicIllness"
                                checked={studentForm.personalSituation?.hasChronicIllness || false}
                                onCheckedChange={(checked) =>
                                  setStudentForm({
                                    ...studentForm,
                                    personalSituation: {
                                      ...studentForm.personalSituation!,
                                      hasChronicIllness: checked as boolean,
                                    },
                                  })
                                }
                              />
                              <Label htmlFor="hasChronicIllness" className="text-sm">
                                Maladie chronique
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="hasLearningDifficulties"
                                checked={studentForm.personalSituation?.hasLearningDifficulties || false}
                                onCheckedChange={(checked) =>
                                  setStudentForm({
                                    ...studentForm,
                                    personalSituation: {
                                      ...studentForm.personalSituation!,
                                      hasLearningDifficulties: checked as boolean,
                                    },
                                  })
                                }
                              />
                              <Label htmlFor="hasLearningDifficulties" className="text-sm">
                                Difficultés d'apprentissage
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="hasLanguageBarriers"
                                checked={studentForm.personalSituation?.hasLanguageBarriers || false}
                                onCheckedChange={(checked) =>
                                  setStudentForm({
                                    ...studentForm,
                                    personalSituation: {
                                      ...studentForm.personalSituation!,
                                      hasLanguageBarriers: checked as boolean,
                                    },
                                  })
                                }
                              />
                              <Label htmlFor="hasLanguageBarriers" className="text-sm">
                                Barrières linguistiques
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="hasFinancialDifficulties"
                                checked={studentForm.personalSituation?.hasFinancialDifficulties || false}
                                onCheckedChange={(checked) =>
                                  setStudentForm({
                                    ...studentForm,
                                    personalSituation: {
                                      ...studentForm.personalSituation!,
                                      hasFinancialDifficulties: checked as boolean,
                                    },
                                  })
                                }
                              />
                              <Label htmlFor="hasFinancialDifficulties" className="text-sm">
                                Difficultés financières
                              </Label>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="hasEmotionalSupport"
                            checked={studentForm.personalSituation?.hasEmotionalSupport || false}
                            onCheckedChange={(checked) =>
                              setStudentForm({
                                ...studentForm,
                                personalSituation: {
                                  ...studentForm.personalSituation!,
                                  hasEmotionalSupport: checked as boolean,
                                },
                              })
                            }
                          />
                          <Label htmlFor="hasEmotionalSupport" className="text-sm">
                            Bénéficie d'un soutien émotionnel
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="needsSpecialAttention"
                            checked={studentForm.personalSituation?.needsSpecialAttention || false}
                            onCheckedChange={(checked) =>
                              setStudentForm({
                                ...studentForm,
                                personalSituation: {
                                  ...studentForm.personalSituation!,
                                  needsSpecialAttention: checked as boolean,
                                },
                              })
                            }
                          />
                          <Label htmlFor="needsSpecialAttention" className="text-sm font-medium">
                            Nécessite une attention particulière
                          </Label>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="additionalNotes">Notes supplémentaires</Label>
                        <Textarea
                          id="additionalNotes"
                          value={studentForm.personalSituation?.additionalNotes || ""}
                          onChange={(e) =>
                            setStudentForm({
                              ...studentForm,
                              personalSituation: {
                                ...studentForm.personalSituation!,
                                additionalNotes: e.target.value,
                              },
                            })
                          }
                          placeholder="Informations supplémentaires qui pourraient aider à personnaliser l'apprentissage..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <Button onClick={handleRegisterStudent} className="w-full bg-blue-600 hover:bg-blue-700">
                      Créer le compte élève
                    </Button>
                  </div>
                )}

                {selectedRole === "teacher" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Prénom *</Label>
                        <Input
                          value={teacherForm.firstName || ""}
                          onChange={(e) => setTeacherForm({ ...teacherForm, firstName: e.target.value })}
                          placeholder="Votre prénom"
                        />
                      </div>
                      <div>
                        <Label>Nom *</Label>
                        <Input
                          value={teacherForm.lastName || ""}
                          onChange={(e) => setTeacherForm({ ...teacherForm, lastName: e.target.value })}
                          placeholder="Votre nom"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Email *</Label>
                        <Input
                          type="email"
                          value={teacherForm.email || ""}
                          onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                          placeholder="votre.email@ecole.fr"
                        />
                      </div>
                      <div>
                        <Label>Mot de passe *</Label>
                        <Input
                          type="password"
                          value={teacherForm.password || ""}
                          onChange={(e) => setTeacherForm({ ...teacherForm, password: e.target.value })}
                          placeholder="Mot de passe sécurisé"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Matière</Label>
                        <Input
                          value={teacherForm.subject || ""}
                          onChange={(e) => setTeacherForm({ ...teacherForm, subject: e.target.value })}
                          placeholder="Mathématiques"
                        />
                      </div>
                      <div>
                        <Label>Langue</Label>
                        <Select
                          value={teacherForm.language || "fr"}
                          onValueChange={(value: "fr" | "ar") => setTeacherForm({ ...teacherForm, language: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fr">Français</SelectItem>
                            <SelectItem value="ar">العربية</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Button onClick={handleRegisterTeacher} className="w-full bg-green-600 hover:bg-green-700">
                      Créer le compte professeur
                    </Button>
                  </div>
                )}

                {selectedRole === "parent" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Prénom *</Label>
                        <Input
                          value={parentForm.firstName || ""}
                          onChange={(e) => setParentForm({ ...parentForm, firstName: e.target.value })}
                          placeholder="Votre prénom"
                        />
                      </div>
                      <div>
                        <Label>Nom *</Label>
                        <Input
                          value={parentForm.lastName || ""}
                          onChange={(e) => setParentForm({ ...parentForm, lastName: e.target.value })}
                          placeholder="Votre nom"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Email *</Label>
                        <Input
                          type="email"
                          value={parentForm.email || ""}
                          onChange={(e) => setParentForm({ ...parentForm, email: e.target.value })}
                          placeholder="votre.email@exemple.com"
                        />
                      </div>
                      <div>
                        <Label>Téléphone</Label>
                        <Input
                          value={parentForm.phone || ""}
                          onChange={(e) => setParentForm({ ...parentForm, phone: e.target.value })}
                          placeholder="06 12 34 56 78"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Mot de passe *</Label>
                        <Input
                          type="password"
                          value={parentForm.password || ""}
                          onChange={(e) => setParentForm({ ...parentForm, password: e.target.value })}
                          placeholder="Mot de passe sécurisé"
                        />
                      </div>
                      <div>
                        <Label>Langue</Label>
                        <Select
                          value={parentForm.language || "fr"}
                          onValueChange={(value: "fr" | "ar") => setParentForm({ ...parentForm, language: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fr">Français</SelectItem>
                            <SelectItem value="ar">العربية</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label>Enfants (sélectionnez vos enfants)</Label>
                      <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-2">
                        {students.map((student) => (
                          <div key={student.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={student.id}
                              checked={parentForm.children?.includes(student.id) || false}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setParentForm({
                                    ...parentForm,
                                    children: [...(parentForm.children || []), student.id],
                                  })
                                } else {
                                  setParentForm({
                                    ...parentForm,
                                    children: (parentForm.children || []).filter((id) => id !== student.id),
                                  })
                                }
                              }}
                            />
                            <Label htmlFor={student.id} className="text-sm">
                              {student.firstName} {student.lastName} ({student.grade}ème année)
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button onClick={handleRegisterParent} className="w-full bg-purple-600 hover:bg-purple-700">
                      Créer le compte parent
                    </Button>
                  </div>
                )}
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center">
              <Button variant="outline" onClick={handleAdminLogin} className="border-gray-300 bg-transparent">
                Accès Administrateur
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!currentUser) return null

  // Render appropriate dashboard based on user role
  if (currentUser.role === "student") {
    return (
      <Dashboard
        student={currentUser.data as Student}
        gameResults={gameResults}
        customExercises={customExercises}
        onAddResult={handleAddResult}
        onLogout={handleLogout}
        isAdmin={isAdmin}
        onAdminLogin={handleAdminLogin}
      />
    )
  }

  if (currentUser.role === "teacher") {
    return (
      <TeacherDashboard
        teacher={currentUser.data as Teacher}
        gameResults={gameResults}
        customExercises={customExercises}
        students={students}
        onAddCustomExercise={handleAddCustomExercise}
        onUpdateCustomExercise={handleUpdateCustomExercise}
        onDeleteCustomExercise={handleDeleteCustomExercise}
        onLogout={handleLogout}
      />
    )
  }

  if (currentUser.role === "parent") {
    const parent = currentUser.data as Parent
    const childrenResults = getChildrenResults(parent.id)

    return (
      <ParentDashboard
        parent={parent}
        gameResults={childrenResults}
        students={students.filter((s) => parent.children.includes(s.id))}
        onLogout={handleLogout}
      />
    )
  }

  return null
}
