"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Gamepad2,
  Trophy,
  Star,
  LogOut,
  Download,
  Calculator,
  Brain,
  Target,
  User,
  BarChart3,
  Heart,
} from "lucide-react"
import GameSelector from "./game-selector"
import StatsPanel from "./stats-panel"
import ContactBar from "./contact-bar"
import { useAuth, useResults, useExercises } from "@/lib/hooks"

interface Student {
  id: string
  first_name: string
  last_name: string
  firstName?: string
  lastName?: string
  grade: string
  language: "fr" | "ar"
  gender: "boy" | "girl"
  familySituation: "both_parents" | "single_parent" | "guardian" | "other"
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

interface GameResult {
  id?: string
  student_id: string
  studentId?: string
  studentName?: string
  game_type: string
  gameType?: string
  score: number
  max_score: number
  maxScore?: number
  created_at?: string
  date?: string
  grade?: string
}

interface CustomExercise {
  id: string
  title: string
  description: string
  grade: string
  subject: string
  questions: any[]
  created_by?: string
  createdBy?: string
  created_at?: string
  createdAt?: string
  is_active?: boolean
  isActive?: boolean
}

interface DashboardProps {
  onLogout?: () => void
  isAdmin?: boolean
  onAdminLogin?: () => void
}

export default function Dashboard({
  onLogout,
  isAdmin = false,
  onAdminLogin,
}: DashboardProps) {
  const [currentView, setCurrentView] = useState<"home" | "games" | "stats">("home")
  const { user, logout } = useAuth()
  const { results, fetchResults, saveResult } = useResults()
  const { exercises, fetchExercises } = useExercises()

  // État local pour les données
  const [gameResults, setGameResults] = useState<GameResult[]>([])
  const [customExercises, setCustomExercises] = useState<CustomExercise[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Charger les données au montage du composant
  useEffect(() => {
    const loadData = async () => {
      if (!user) return
      
      setIsLoading(true)
      try {
        // Charger les résultats de l'utilisateur
        await fetchResults(user.id)
        
        // Charger les exercices pour le niveau de l'utilisateur
        await fetchExercises({ grade: user.grade })
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [user, fetchResults, fetchExercises])

  // Mettre à jour les états locaux quand les données changent
  useEffect(() => {
    setGameResults(results || [])
  }, [results])

  useEffect(() => {
    setCustomExercises(exercises || [])
  }, [exercises])

  // Fonction pour ajouter un résultat
  const handleAddResult = async (result: Omit<GameResult, "student_id" | "studentName" | "created_at" | "grade">) => {
    if (!user) return

    try {
      const newResult = {
        student_id: user.id,
        game_type: result.game_type || result.gameType || '',
        score: result.score,
        max_score: result.max_score || result.maxScore || 0,
      }

      await saveResult(newResult)
      // Recharger les résultats après ajout
      await fetchResults(user.id)
    } catch (error) {
      console.error('Erreur lors de l\'ajout du résultat:', error)
    }
  }

  // Fonction de déconnexion
  const handleLogout = () => {
    logout()
    if (onLogout) {
      onLogout()
    }
  }

  // Si pas d'utilisateur connecté, ne rien afficher
  if (!user) {
    return null
  }

  // Adapter les données utilisateur pour la compatibilité
  const student: Student = {
    id: user.id,
    first_name: user.first_name || user.firstName || '',
    last_name: user.last_name || user.lastName || '',
    firstName: user.first_name || user.firstName || '',
    lastName: user.last_name || user.lastName || '',
    grade: user.grade || '',
    language: user.language || 'fr',
    gender: user.gender || 'boy',
    familySituation: user.familySituation || 'both_parents',
    personalSituation: user.personalSituation || {
      hasLostParent: false,
      hasLostSibling: false,
      hasLostGrandparent: false,
      hasChronicIllness: false,
      hasLearningDifficulties: false,
      hasEmotionalSupport: true,
      livesWithExtendedFamily: false,
      hasFinancialDifficulties: false,
      hasLanguageBarriers: false,
      needsSpecialAttention: false,
      additionalNotes: ''
    }
  }

  // Couleurs basées sur le genre (version plus foncée)
  const getThemeColors = (gender: "boy" | "girl") => {
    if (gender === "girl") {
      return {
        primary: "from-pink-700 to-purple-800",
        secondary: "bg-pink-100",
        accent: "text-pink-700",
        button: "bg-pink-700 hover:bg-pink-800",
        border: "border-pink-300",
        headerBg: "from-pink-100 to-purple-100",
        cardAccent: "bg-pink-100 border-pink-300",
        iconBg: "bg-pink-700",
        iconBg2: "bg-purple-600",
        heroImage: "/images/girl-learning.png",
      }
    } else {
      return {
        primary: "from-blue-700 to-purple-800",
        secondary: "bg-blue-100",
        accent: "text-blue-700",
        button: "bg-blue-700 hover:bg-blue-800",
        border: "border-blue-300",
        headerBg: "from-blue-100 to-purple-100",
        cardAccent: "bg-blue-100 border-blue-300",
        iconBg: "bg-blue-700",
        iconBg2: "bg-purple-600",
        heroImage: "/images/boy-learning.png",
      }
    }
  }

  const themeColors = getThemeColors(student.gender)

  const translations = {
    fr: {
      welcome: "Bienvenue",
      dashboard: "Tableau de bord",
      games: "Jeux",
      stats: "Statistiques",
      logout: "Déconnexion",
      downloadResults: "Télécharger résultats",
      grade: "Niveau",
      language: "Langue",
      totalGames: "Jeux joués",
      averageScore: "Score moyen",
      bestScore: "Meilleur score",
      recentActivity: "Activité récente",
      startLearning: "Commencer à apprendre",
      playGames: "Jouer aux jeux",
      viewProgress: "Voir les progrès",
      mathTopics: "Sujets mathématiques",
      numbers: "Nombres",
      operations: "Opérations",
      geometry: "Géométrie",
      fractions: "Fractions",
      measurement: "Mesures",
      problems: "Problèmes",
      customExercises: "Exercices personnalisés",
      newExercises: "Nouveaux exercices disponibles",
    },
    ar: {
      welcome: "مرحباً",
      dashboard: "لوحة التحكم",
      games: "الألعاب",
      stats: "الإحصائيات",
      logout: "تسجيل الخروج",
      downloadResults: "تحميل النتائج",
      grade: "المستوى",
      language: "اللغة",
      totalGames: "الألعاب المُلعبة",
      averageScore: "المتوسط",
      bestScore: "أفضل نتيجة",
      recentActivity: "النشاط الأخير",
      startLearning: "ابدأ التعلم",
      playGames: "العب الألعاب",
      viewProgress: "عرض التقدم",
      mathTopics: "مواضيع الرياضيات",
      numbers: "الأرقام",
      operations: "العمليات",
      geometry: "الهندسة",
      fractions: "الكسور",
      measurement: "القياسات",
      problems: "المسائل",
      customExercises: "تمارين مخصصة",
      newExercises: "تمارين جديدة متاحة",
    },
  }

  const t = translations[student.language]

  const studentResults = gameResults.filter((result) => result.studentId === student.id)
  const totalGames = studentResults.length
  const averageScore =
    totalGames > 0
      ? Math.round(studentResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / totalGames)
      : 0
  const bestScore =
    totalGames > 0 ? Math.max(...studentResults.map((result) => (result.score / result.maxScore) * 100)) : 0

  // Filter custom exercises for student's grade
  const availableCustomExercises = customExercises.filter(
    (exercise) => exercise.grade === student.grade && exercise.isActive,
  )

  const downloadExcel = () => {
    const headers = ["ID Étudiant", "Nom", "Type de jeu", "Score", "Score Max", "Pourcentage", "Date", "Niveau"]
    const csvContent = [
      headers.join(","),
      ...gameResults.map((result) =>
        [
          result.studentId,
          result.studentName,
          result.gameType,
          result.score,
          result.maxScore,
          Math.round((result.score / result.maxScore) * 100) + "%",
          new Date(result.date).toLocaleDateString(),
          result.grade,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "resultats_mathematiques.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const renderHome = () => (
    <div className="space-y-6">
      <ContactBar language={student.language} />

      {/* Welcome Section with beautiful image */}
      <Card className={`bg-gradient-to-r ${themeColors.primary} text-white border-0 overflow-hidden`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">
                {t.welcome}, {student.firstName}! {student.gender === "girl" ? "✨" : "🚀"}
              </h2>
              <p className={`${student.gender === "girl" ? "text-pink-100" : "text-blue-100"} text-lg`}>
                {t.startLearning}
              </p>
              {student.personalSituation.needsSpecialAttention && (
                <div className="flex items-center mt-2 text-yellow-200">
                  <Heart className="w-4 h-4 mr-2" />
                  <span className="text-sm">Attention particulière activée</span>
                </div>
              )}
            </div>
            <div className="flex-shrink-0 ml-6">
              <img
                src={themeColors.heroImage || "/placeholder.svg"}
                alt="Learning illustration"
                className="w-32 h-32 object-cover rounded-full shadow-lg border-4 border-white/20"
                onError={(e) => {
                  e.currentTarget.src = `/placeholder.svg?height=128&width=128&query=${student.gender === "girl" ? "girl learning mathematics" : "boy learning mathematics"}`
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Custom Exercises Alert */}
      {availableCustomExercises.length > 0 && (
        <Card className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Star className="w-6 h-6 mr-3" />
                <div>
                  <h3 className="font-bold">{t.newExercises}</h3>
                  <p className="text-sm opacity-90">
                    {availableCustomExercises.length} nouveaux exercices de vos professeurs
                  </p>
                </div>
              </div>
              <Button
                variant="secondary"
                onClick={() => setCurrentView("games")}
                className="bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                Voir
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className={themeColors.cardAccent}>
          <CardContent className="p-4 text-center">
            <Trophy className={`w-8 h-8 ${themeColors.accent} mx-auto mb-2`} />
            <p className={`text-2xl font-bold ${student.gender === "girl" ? "text-pink-800" : "text-blue-800"}`}>
              {totalGames}
            </p>
            <p className={`${themeColors.accent} text-sm`}>{t.totalGames}</p>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4 text-center">
            <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-800">{averageScore}%</p>
            <p className="text-green-600 text-sm">{t.averageScore}</p>
          </CardContent>
        </Card>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4 text-center">
            <Star className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-yellow-800">{Math.round(bestScore)}%</p>
            <p className="text-yellow-600 text-sm">{t.bestScore}</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card
          className="hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
          onClick={() => setCurrentView("games")}
        >
          <CardContent className="p-6 text-center">
            <Gamepad2 className={`w-12 h-12 ${themeColors.accent} mx-auto mb-4`} />
            <h3
              className={`text-lg font-semibold ${student.gender === "girl" ? "text-pink-900" : "text-blue-900"} mb-2`}
            >
              {t.playGames}
            </h3>
            <p className={`${themeColors.accent} text-sm`}>Jeux interactifs et amusants</p>
            {availableCustomExercises.length > 0 && (
              <Badge className="mt-2 bg-orange-100 text-orange-800">+{availableCustomExercises.length} nouveaux</Badge>
            )}
          </CardContent>
        </Card>

        <Card
          className="hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
          onClick={() => setCurrentView("stats")}
        >
          <CardContent className="p-6 text-center">
            <BarChart3 className={`w-12 h-12 ${themeColors.accent} mx-auto mb-4`} />
            <h3
              className={`text-lg font-semibold ${student.gender === "girl" ? "text-pink-900" : "text-blue-900"} mb-2`}
            >
              {t.viewProgress}
            </h3>
            <p className={`${themeColors.accent} text-sm`}>Suivez vos progrès</p>
          </CardContent>
        </Card>
      </div>

      {/* Math Topics Preview */}
      <Card>
        <CardHeader>
          <CardTitle className={`${student.gender === "girl" ? "text-pink-900" : "text-blue-900"} flex items-center`}>
            <BookOpen className="w-5 h-5 mr-2" />
            {t.mathTopics}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              {
                name: t.numbers,
                icon: "🔢",
                color: student.gender === "girl" ? "bg-pink-100 text-pink-800" : "bg-blue-100 text-blue-800",
              },
              { name: t.operations, icon: "➕", color: "bg-green-100 text-green-800" },
              { name: t.geometry, icon: "📐", color: "bg-purple-100 text-purple-800" },
              { name: t.fractions, icon: "🍕", color: "bg-orange-100 text-orange-800" },
              {
                name: t.measurement,
                icon: "📏",
                color: student.gender === "girl" ? "bg-pink-100 text-pink-800" : "bg-indigo-100 text-indigo-800",
              },
              { name: t.problems, icon: "🧩", color: "bg-indigo-100 text-indigo-800" },
            ].map((topic, index) => (
              <Badge
                key={index}
                className={`${topic.color} p-3 justify-center text-sm font-medium hover:shadow-md transition-shadow`}
              >
                <span className="mr-2">{topic.icon}</span>
                {topic.name}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Custom Exercises Section */}
      {availableCustomExercises.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className={`${student.gender === "girl" ? "text-pink-900" : "text-blue-900"} flex items-center`}>
              <Star className="w-5 h-5 mr-2" />
              {t.customExercises}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableCustomExercises.slice(0, 4).map((exercise) => (
                <Card key={exercise.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{exercise.title}</h4>
                      <Badge
                        className={
                          exercise.type === "quiz" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"
                        }
                      >
                        {exercise.type === "quiz" ? "Quiz" : "Exercice"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{exercise.description}</p>
                    <p className="text-xs text-gray-500">
                      {exercise.questions.length} questions • Créé le{" "}
                      {new Date(exercise.createdAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            {availableCustomExercises.length > 4 && (
              <div className="text-center mt-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentView("games")}
                  className={`${themeColors.border} ${themeColors.accent}`}
                >
                  Voir tous les exercices ({availableCustomExercises.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )

  return (
    <div className={`min-h-screen bg-gradient-to-br ${themeColors.headerBg}`}>
      {/* Header */}
      <header className={`bg-white shadow-sm ${themeColors.border} border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex space-x-1">
                <div className={`w-8 h-8 ${themeColors.iconBg} rounded-full flex items-center justify-center`}>
                  <Calculator className="w-4 h-4 text-white" />
                </div>
                <div className={`w-8 h-8 ${themeColors.iconBg2} rounded-full flex items-center justify-center`}>
                  <Brain className="w-4 h-4 text-white" />
                </div>
              </div>
              <h1 className={`text-xl font-bold ${student.gender === "girl" ? "text-pink-900" : "text-blue-900"}`}>
                Einsteineur
              </h1>
            </div>

            <nav className="flex space-x-4">
              <Button
                variant={currentView === "home" ? "default" : "ghost"}
                onClick={() => setCurrentView("home")}
                className={currentView === "home" ? themeColors.button : ""}
              >
                <User className="w-4 h-4 mr-2" />
                {t.dashboard}
              </Button>
              <Button
                variant={currentView === "games" ? "default" : "ghost"}
                onClick={() => setCurrentView("games")}
                className={currentView === "games" ? themeColors.button : ""}
              >
                <Gamepad2 className="w-4 h-4 mr-2" />
                {t.games}
                {availableCustomExercises.length > 0 && (
                  <Badge className="ml-2 bg-orange-500 text-white text-xs">{availableCustomExercises.length}</Badge>
                )}
              </Button>
              <Button
                variant={currentView === "stats" ? "default" : "ghost"}
                onClick={() => setCurrentView("stats")}
                className={currentView === "stats" ? themeColors.button : ""}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                {t.stats}
              </Button>
            </nav>

            <div className="flex items-center space-x-4">
              {isAdmin && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={downloadExcel}
                  className={`${themeColors.border} ${themeColors.accent} hover:${themeColors.secondary} bg-transparent`}
                >
                  <Download className="w-4 h-4 mr-2" />
                  {t.downloadResults}
                </Button>
              )}
              {!isAdmin && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onAdminLogin}
                  className="border-gray-200 text-gray-700 hover:bg-gray-50 bg-transparent"
                >
                  Admin
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={onLogout}
                className="border-red-200 text-red-700 hover:bg-red-50 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                {t.logout}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === "home" && renderHome()}
        {currentView === "games" && (
          <GameSelector student={student} customExercises={availableCustomExercises} onAddResult={onAddResult} />
        )}
        {currentView === "stats" && <StatsPanel student={student} gameResults={studentResults} />}
      </main>
    </div>
  )
}
