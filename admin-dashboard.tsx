"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Label } from "@/components/ui/label"
import {
  Users,
  BookOpen,
  BarChart3,
  Settings,
  Shield,
  Download,
  Edit,
  Trash2,
  Eye,
  Plus,
  UserCheck,
  GraduationCap,
  Baby,
  FileText,
  TrendingUp,
  Award,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
} from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
  gender: "boy" | "girl"
  personalSituation: any
}

interface Teacher {
  id: string
  firstName: string
  lastName: string
  email: string
  subject: string
  language: "fr" | "ar"
}

interface Parent {
  id: string
  firstName: string
  lastName: string
  email: string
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

interface AdminDashboardProps {
  gameResults: GameResult[]
  customExercises: CustomExercise[]
  students: Student[]
  teachers: Teacher[]
  parents: Parent[]
  onAddCustomExercise: (exercise: Omit<CustomExercise, "id" | "createdAt">) => void
  onUpdateCustomExercise: (id: string, updates: Partial<CustomExercise>) => void
  onDeleteCustomExercise: (id: string) => void
}

export default function AdminDashboard({
  gameResults,
  customExercises,
  students,
  teachers,
  parents,
  onAddCustomExercise,
  onUpdateCustomExercise,
  onDeleteCustomExercise,
}: AdminDashboardProps) {
  const [currentView, setCurrentView] = useState<"overview" | "users" | "content" | "analytics" | "settings">(
    "overview",
  )
  const [selectedUserType, setSelectedUserType] = useState<"students" | "teachers" | "parents">("students")
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [editMode, setEditMode] = useState(false)

  // Statistics calculations
  const totalUsers = students.length + teachers.length + parents.length
  const totalActivities = gameResults.length
  const averageScore =
    gameResults.length > 0
      ? Math.round(
          gameResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / gameResults.length,
        )
      : 0
  const activeExercises = customExercises.filter((ex) => ex.isActive).length

  // Recent activity (last 7 days)
  const recentActivity = gameResults.filter(
    (result) => new Date().getTime() - new Date(result.date).getTime() < 7 * 24 * 60 * 60 * 1000,
  )

  // Performance by grade
  const performanceByGrade = [1, 2, 3, 4, 5, 6].map((grade) => {
    const gradeResults = gameResults.filter((result) => result.grade === grade.toString())
    const avgScore =
      gradeResults.length > 0
        ? Math.round(
            gradeResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / gradeResults.length,
          )
        : 0
    return { grade, avgScore, count: gradeResults.length }
  })

  const downloadSystemReport = () => {
    const reportContent = `
RAPPORT SYSTÈME EINSTEINEUR
Date: ${new Date().toLocaleDateString()}

STATISTIQUES GÉNÉRALES:
- Utilisateurs totaux: ${totalUsers}
- Étudiants: ${students.length}
- Professeurs: ${teachers.length}
- Parents: ${parents.length}
- Activités totales: ${totalActivities}
- Score moyen global: ${averageScore}%
- Exercices actifs: ${activeExercises}

PERFORMANCE PAR NIVEAU:
${performanceByGrade
  .map((grade) => `- ${grade.grade}ème année: ${grade.avgScore}% (${grade.count} activités)`)
  .join("\n")}

ACTIVITÉ RÉCENTE (7 derniers jours):
- Activités: ${recentActivity.length}
- Score moyen récent: ${
      recentActivity.length > 0
        ? Math.round(
            recentActivity.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) /
              recentActivity.length,
          )
        : 0
    }%

EXERCICES PAR CRÉATEUR:
${teachers
  .map((teacher) => {
    const teacherExercises = customExercises.filter((ex) => ex.createdBy === teacher.id)
    return `- ${teacher.firstName} ${teacher.lastName}: ${teacherExercises.length} exercices`
  })
  .join("\n")}
    `

    const element = document.createElement("a")
    const file = new Blob([reportContent], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `rapport_systeme_${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const renderOverview = () => (
    <div className="space-y-6">
      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-800">{totalUsers}</p>
            <p className="text-blue-600 text-sm">Utilisateurs totaux</p>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4 text-center">
            <BarChart3 className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-800">{totalActivities}</p>
            <p className="text-green-600 text-sm">Activités totales</p>
          </CardContent>
        </Card>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4 text-center">
            <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-yellow-800">{averageScore}%</p>
            <p className="text-yellow-600 text-sm">Score moyen</p>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-4 text-center">
            <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-800">{activeExercises}</p>
            <p className="text-purple-600 text-sm">Exercices actifs</p>
          </CardContent>
        </Card>
      </div>

      {/* User Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <GraduationCap className="w-5 h-5 mr-2" />
              Étudiants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Total:</span>
                <span className="font-bold">{students.length}</span>
              </div>
              {[1, 2, 3, 4, 5, 6].map((grade) => (
                <div key={grade} className="flex justify-between text-sm">
                  <span>{grade}ème année:</span>
                  <span>{students.filter((s) => s.grade === grade.toString()).length}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Professeurs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Total:</span>
                <span className="font-bold">{teachers.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Français:</span>
                <span>{teachers.filter((t) => t.language === "fr").length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Arabe:</span>
                <span>{teachers.filter((t) => t.language === "ar").length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Exercices créés:</span>
                <span>{customExercises.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Baby className="w-5 h-5 mr-2" />
              Parents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Total:</span>
                <span className="font-bold">{parents.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Enfants suivis:</span>
                <span>{parents.reduce((sum, p) => sum + p.children.length, 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Français:</span>
                <span>{parents.filter((p) => p.language === "fr").length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Arabe:</span>
                <span>{parents.filter((p) => p.language === "ar").length}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance by Grade */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Performance par niveau
            </CardTitle>
            <Button onClick={downloadSystemReport} className="bg-blue-600 hover:bg-blue-700">
              <Download className="w-4 h-4 mr-2" />
              Rapport système
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {performanceByGrade.map((grade) => (
              <div key={grade.grade}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">{grade.grade}ème année</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{grade.count} activités</span>
                    <span className="text-sm font-bold">{grade.avgScore}%</span>
                  </div>
                </div>
                <Progress value={grade.avgScore} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Activité récente (7 derniers jours)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentActivity.length > 0 ? (
            <div className="space-y-3">
              {recentActivity.slice(0, 10).map((result, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{result.studentName}</p>
                    <p className="text-sm text-gray-600">
                      {result.gameType} - {result.grade}ème année
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge
                      className={`${
                        result.score / result.maxScore >= 0.8
                          ? "bg-green-100 text-green-800"
                          : result.score / result.maxScore >= 0.6
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {Math.round((result.score / result.maxScore) * 100)}%
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">{new Date(result.date).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Aucune activité récente</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )

  const renderUsers = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des utilisateurs</h2>
        <Select
          value={selectedUserType}
          onValueChange={(value: "students" | "teachers" | "parents") => setSelectedUserType(value)}
        >
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="students">
              <div className="flex items-center">
                <GraduationCap className="w-4 h-4 mr-2" />
                Étudiants ({students.length})
              </div>
            </SelectItem>
            <SelectItem value="teachers">
              <div className="flex items-center">
                <BookOpen className="w-4 h-4 mr-2" />
                Professeurs ({teachers.length})
              </div>
            </SelectItem>
            <SelectItem value="parents">
              <div className="flex items-center">
                <Baby className="w-4 h-4 mr-2" />
                Parents ({parents.length})
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>
                {selectedUserType === "students" && "Liste des étudiants"}
                {selectedUserType === "teachers" && "Liste des professeurs"}
                {selectedUserType === "parents" && "Liste des parents"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {selectedUserType === "students" &&
                  students.map((student) => (
                    <div
                      key={student.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedUser?.id === student.id ? "bg-blue-50 border-blue-300" : "hover:bg-gray-50"
                      }`}
                      onClick={() => setSelectedUser(student)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">
                            {student.firstName} {student.lastName}
                          </p>
                          <p className="text-sm text-gray-600">
                            {student.grade}ème année - {student.language === "fr" ? "Français" : "العربية"}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">{student.gender === "boy" ? "Garçon" : "Fille"}</Badge>
                          {student.personalSituation?.needsSpecialAttention && (
                            <AlertTriangle className="w-4 h-4 text-yellow-600" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                {selectedUserType === "teachers" &&
                  teachers.map((teacher) => (
                    <div
                      key={teacher.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedUser?.id === teacher.id ? "bg-blue-50 border-blue-300" : "hover:bg-gray-50"
                      }`}
                      onClick={() => setSelectedUser(teacher)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">
                            {teacher.firstName} {teacher.lastName}
                          </p>
                          <p className="text-sm text-gray-600">
                            {teacher.subject} - {teacher.language === "fr" ? "Français" : "العربية"}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">
                            {customExercises.filter((ex) => ex.createdBy === teacher.id).length} exercices
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}

                {selectedUserType === "parents" &&
                  parents.map((parent) => (
                    <div
                      key={parent.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedUser?.id === parent.id ? "bg-blue-50 border-blue-300" : "hover:bg-gray-50"
                      }`}
                      onClick={() => setSelectedUser(parent)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">
                            {parent.firstName} {parent.lastName}
                          </p>
                          <p className="text-sm text-gray-600">
                            {parent.email} - {parent.language === "fr" ? "Français" : "العربية"}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">{parent.children.length} enfants</Badge>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User Details */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Détails de l'utilisateur</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedUser ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Informations générales</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Nom:</strong> {selectedUser.firstName} {selectedUser.lastName}
                      </p>
                      {selectedUser.email && (
                        <p>
                          <strong>Email:</strong> {selectedUser.email}
                        </p>
                      )}
                      {selectedUser.grade && (
                        <p>
                          <strong>Niveau:</strong> {selectedUser.grade}ème année
                        </p>
                      )}
                      {selectedUser.subject && (
                        <p>
                          <strong>Matière:</strong> {selectedUser.subject}
                        </p>
                      )}
                      {selectedUser.phone && (
                        <p>
                          <strong>Téléphone:</strong> {selectedUser.phone}
                        </p>
                      )}
                      <p>
                        <strong>Langue:</strong> {selectedUser.language === "fr" ? "Français" : "العربية"}
                      </p>
                    </div>
                  </div>

                  {selectedUserType === "students" && selectedUser.personalSituation && (
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Situation personnelle</h3>
                      <div className="space-y-2 text-sm">
                        {selectedUser.personalSituation.needsSpecialAttention && (
                          <div className="flex items-center p-2 bg-yellow-50 rounded">
                            <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2" />
                            <span className="text-yellow-800">Nécessite une attention particulière</span>
                          </div>
                        )}
                        {selectedUser.personalSituation.hasLearningDifficulties && (
                          <div className="flex items-center p-2 bg-blue-50 rounded">
                            <BookOpen className="w-4 h-4 text-blue-600 mr-2" />
                            <span className="text-blue-800">Difficultés d'apprentissage</span>
                          </div>
                        )}
                        {selectedUser.personalSituation.additionalNotes && (
                          <div className="p-2 bg-gray-50 rounded">
                            <p className="text-gray-700">
                              <strong>Notes:</strong> {selectedUser.personalSituation.additionalNotes}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedUserType === "parents" && (
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Enfants</h3>
                      <div className="space-y-2">
                        {selectedUser.children.map((childId: string) => {
                          const child = students.find((s) => s.id === childId)
                          return child ? (
                            <div key={childId} className="p-2 bg-gray-50 rounded text-sm">
                              {child.firstName} {child.lastName} ({child.grade}ème année)
                            </div>
                          ) : null
                        })}
                      </div>
                    </div>
                  )}

                  {selectedUserType === "teachers" && (
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Exercices créés</h3>
                      <div className="space-y-2">
                        {customExercises
                          .filter((ex) => ex.createdBy === selectedUser.id)
                          .map((exercise) => (
                            <div key={exercise.id} className="p-2 bg-gray-50 rounded text-sm">
                              <div className="flex items-center justify-between">
                                <span>{exercise.title}</span>
                                <Badge
                                  className={
                                    exercise.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                                  }
                                >
                                  {exercise.isActive ? "Actif" : "Inactif"}
                                </Badge>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-2 pt-4">
                    <Button variant="outline" className="flex-1 bg-transparent">
                      <Edit className="w-4 h-4 mr-2" />
                      Modifier
                    </Button>
                    <Button variant="outline" className="text-red-600 hover:text-red-700 bg-transparent">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <UserCheck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Sélectionnez un utilisateur pour voir les détails</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  const renderContent = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Gestion du contenu</h2>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-2" />
          Nouvel exercice
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customExercises.map((exercise) => {
          const creator = teachers.find((t) => t.id === exercise.createdBy)
          return (
            <Card key={exercise.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{exercise.title}</CardTitle>
                  <Badge className={exercise.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                    {exercise.isActive ? "Actif" : "Inactif"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{exercise.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Niveau:</span>
                    <span>{exercise.grade}ème année</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span>{exercise.type === "exercise" ? "Exercice" : "Quiz"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Questions:</span>
                    <span>{exercise.questions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Créé par:</span>
                    <span>{creator ? `${creator.firstName} ${creator.lastName}` : "Inconnu"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span>{new Date(exercise.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Eye className="w-4 h-4 mr-2" />
                    Voir
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Edit className="w-4 h-4 mr-2" />
                    Modifier
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onDeleteCustomExercise(exercise.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {customExercises.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">Aucun exercice créé</p>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Créer le premier exercice
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Analyses et rapports</h2>
        <Button onClick={downloadSystemReport} className="bg-blue-600 hover:bg-blue-700">
          <Download className="w-4 h-4 mr-2" />
          Exporter les données
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{averageScore}%</p>
            <p className="text-sm text-gray-600">Score moyen global</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{recentActivity.length}</p>
            <p className="text-sm text-gray-600">Activités cette semaine</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {gameResults.filter((r) => r.score / r.maxScore >= 0.8).length}
            </p>
            <p className="text-sm text-gray-600">Excellents résultats</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {gameResults.filter((r) => r.score / r.maxScore < 0.6).length}
            </p>
            <p className="text-sm text-gray-600">Résultats à améliorer</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance par niveau</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {performanceByGrade.map((grade) => (
                <div key={grade.grade}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">{grade.grade}ème année</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">{grade.count} activités</span>
                      <span className="text-sm font-bold">{grade.avgScore}%</span>
                    </div>
                  </div>
                  <Progress value={grade.avgScore} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Utilisation par type d'activité</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {["Jeu", "Exercice", "Quiz"].map((type) => {
                const count = gameResults.filter((r) => r.gameType.includes(type)).length
                const percentage = totalActivities > 0 ? Math.round((count / totalActivities) * 100) : 0
                return (
                  <div key={type}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">{type}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{count} activités</span>
                        <span className="text-sm font-bold">{percentage}%</span>
                      </div>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Chronologie d'activité (30 derniers jours)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {gameResults
              .filter((result) => new Date().getTime() - new Date(result.date).getTime() < 30 * 24 * 60 * 60 * 1000)
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .slice(0, 20)
              .map((result, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div>
                    <span className="text-sm font-medium">{result.studentName}</span>
                    <span className="text-xs text-gray-500 ml-2">
                      {result.gameType} - {result.grade}ème année
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant="outline"
                      className={
                        result.score / result.maxScore >= 0.8
                          ? "border-green-300 text-green-700"
                          : result.score / result.maxScore >= 0.6
                            ? "border-yellow-300 text-yellow-700"
                            : "border-red-300 text-red-700"
                      }
                    >
                      {Math.round((result.score / result.maxScore) * 100)}%
                    </Badge>
                    <span className="text-xs text-gray-500">{new Date(result.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderSettings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Paramètres système</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              Configuration générale
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="systemName">Nom du système</Label>
              <Input id="systemName" defaultValue="Einsteineur" />
            </div>
            <div>
              <Label htmlFor="defaultLanguage">Langue par défaut</Label>
              <Select defaultValue="fr">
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
              <Label htmlFor="maxStudentsPerClass">Nombre max d'élèves par classe</Label>
              <Input id="maxStudentsPerClass" type="number" defaultValue="30" />
            </div>
            <div>
              <Label htmlFor="sessionTimeout">Délai d'expiration de session (minutes)</Label>
              <Input id="sessionTimeout" type="number" defaultValue="60" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Sécurité et permissions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="minPasswordLength">Longueur minimale du mot de passe</Label>
              <Input id="minPasswordLength" type="number" defaultValue="8" />
            </div>
            <div>
              <Label htmlFor="maxLoginAttempts">Tentatives de connexion max</Label>
              <Input id="maxLoginAttempts" type="number" defaultValue="5" />
            </div>
            <div>
              <Label htmlFor="dataRetention">Rétention des données (jours)</Label>
              <Input id="dataRetention" type="number" defaultValue="365" />
            </div>
            <div>
              <Label htmlFor="backupFrequency">Fréquence de sauvegarde</Label>
              <Select defaultValue="daily">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Toutes les heures</SelectItem>
                  <SelectItem value="daily">Quotidienne</SelectItem>
                  <SelectItem value="weekly">Hebdomadaire</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Actions système</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Download className="w-4 h-4 mr-2" />
              Sauvegarder les données
            </Button>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Maintenance système
            </Button>
            <Button variant="outline" className="text-red-600 hover:text-red-700 bg-transparent">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Réinitialiser système
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Informations système</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p>
                <strong>Version:</strong> 1.0.0
              </p>
              <p>
                <strong>Dernière mise à jour:</strong> {new Date().toLocaleDateString()}
              </p>
              <p>
                <strong>Base de données:</strong> LocalStorage
              </p>
            </div>
            <div>
              <p>
                <strong>Utilisateurs actifs:</strong> {totalUsers}
              </p>
              <p>
                <strong>Espace utilisé:</strong> ~
                {Math.round(
                  JSON.stringify({ students, teachers, parents, gameResults, customExercises }).length / 1024,
                )}{" "}
                KB
              </p>
              <p>
                <strong>Statut:</strong> <span className="text-green-600">Opérationnel</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="space-y-6">
      <Tabs value={currentView} onValueChange={(value) => setCurrentView(value as any)}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="users">Utilisateurs</TabsTrigger>
          <TabsTrigger value="content">Contenu</TabsTrigger>
          <TabsTrigger value="analytics">Analyses</TabsTrigger>
          <TabsTrigger value="settings">Paramètres</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">{renderOverview()}</TabsContent>
        <TabsContent value="users">{renderUsers()}</TabsContent>
        <TabsContent value="content">{renderContent()}</TabsContent>
        <TabsContent value="analytics">{renderAnalytics()}</TabsContent>
        <TabsContent value="settings">{renderSettings()}</TabsContent>
      </Tabs>
    </div>
  )
}
