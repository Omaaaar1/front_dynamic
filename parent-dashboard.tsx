"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import studentDB from "./database.js"
import {
  Baby,
  BarChart3,
  Calendar,
  Clock,
  Download,
  Heart,
  Star,
  TrendingUp,
  User,
  Users,
  Award,
  BookOpen,
  Target,
} from "lucide-react"

interface Parent {
  id: string
  firstName: string
  lastName: string
  email: string
  children: string[]
  language: "fr" | "ar"
  phone: string
}

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
  gender: "boy" | "girl"
  personalSituation: any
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

interface ParentDashboardProps {
  parent: Parent
  gameResults: GameResult[]
  students: Student[]
  onLogout: () => void
}

export default function ParentDashboard({ parent, gameResults, students, onLogout }: ParentDashboardProps) {
  const [selectedChild, setSelectedChild] = useState<string>(students[0]?.id || "")
  const [currentView, setCurrentView] = useState<"overview" | "progress" | "reports">("overview")
  const [realResults, setRealResults] = useState<any[]>([])
  const [studentStats, setStudentStats] = useState<any>({})

  // Charger les résultats réels depuis la base de données
  useEffect(() => {
    if (selectedChild) {
      const results = studentDB.getRecentResults(selectedChild, 20);
      const stats = studentDB.getStudentStats(selectedChild);
      setRealResults(results);
      setStudentStats(stats);
    }
  }, [selectedChild]);

  const translations = {
    fr: {
      welcome: "Bienvenue",
      dashboard: "Tableau de bord",
      overview: "Vue d'ensemble",
      progress: "Progrès",
      reports: "Rapports",
      logout: "Déconnexion",
      myChildren: "Mes enfants",
      selectChild: "Sélectionner un enfant",
      totalActivities: "Activités totales",
      averageScore: "Score moyen",
      timeSpent: "Temps passé",
      recentActivity: "Activité récente",
      weeklyProgress: "Progrès hebdomadaire",
      strongAreas: "Points forts",
      improvementAreas: "À améliorer",
      recommendations: "Recommandations",
      downloadReport: "Télécharger le rapport",
      noActivity: "Aucune activité récente",
      excellent: "Excellent",
      good: "Bien",
      needsWork: "À travailler",
      mathematics: "Mathématiques",
      exercises: "Exercices",
      games: "Jeux",
      quizzes: "Quiz",
      lastWeek: "Semaine dernière",
      thisWeek: "Cette semaine",
      improvement: "Amélioration",
      grade: "Niveau",
      score: "Score",
      date: "Date",
      activity: "Activité",
      performance: "Performance",
      encourageChild: "Encouragez votre enfant à continuer ses efforts !",
      practiceMore: "Votre enfant devrait s'exercer davantage dans ces domaines",
      keepGoing: "Continuez sur cette lancée !",
      scheduleStudy: "Planifiez des sessions d'étude régulières",
      rewardProgress: "Récompensez les progrès accomplis",
      contactTeacher: "Contactez l'enseignant si nécessaire",
    },
    ar: {
      welcome: "مرحباً",
      dashboard: "لوحة التحكم",
      overview: "نظرة عامة",
      progress: "التقدم",
      reports: "التقارير",
      logout: "تسجيل الخروج",
      myChildren: "أطفالي",
      selectChild: "اختر طفل",
      totalActivities: "إجمالي الأنشطة",
      averageScore: "المتوسط",
      timeSpent: "الوقت المستغرق",
      recentActivity: "النشاط الأخير",
      weeklyProgress: "التقدم الأسبوعي",
      strongAreas: "نقاط القوة",
      improvementAreas: "للتحسين",
      recommendations: "التوصيات",
      downloadReport: "تحميل التقرير",
      noActivity: "لا يوجد نشاط حديث",
      excellent: "ممتاز",
      good: "جيد",
      needsWork: "يحتاج عمل",
      mathematics: "الرياضيات",
      exercises: "التمارين",
      games: "الألعاب",
      quizzes: "الاختبارات",
      lastWeek: "الأسبوع الماضي",
      thisWeek: "هذا الأسبوع",
      improvement: "تحسن",
      grade: "المستوى",
      score: "النتيجة",
      date: "التاريخ",
      activity: "النشاط",
      performance: "الأداء",
      encourageChild: "شجع طفلك على مواصلة جهوده!",
      practiceMore: "يجب على طفلك التدرب أكثر في هذه المجالات",
      keepGoing: "استمر على هذا المنوال!",
      scheduleStudy: "جدولة جلسات دراسة منتظمة",
      rewardProgress: "مكافأة التقدم المحرز",
      contactTeacher: "اتصل بالمعلم إذا لزم الأمر",
    },
  }

  const t = translations[parent.language]

  const selectedStudent = students.find((s) => s.id === selectedChild)
  
  // Utiliser les données réelles de la base de données
  const childResults = realResults || []
  const totalActivities = studentStats.totalTests || 0
  const averageScore = studentStats.averageScore || 0
  const bestScore = studentStats.bestScore || 0
  const recentAverage = studentStats.recentAverage || 0
  const improvement = studentStats.improvement || 0

  const getPerformanceLevel = (score: number) => {
    if (score >= 80) return { level: t.excellent, color: "text-green-600", bgColor: "bg-green-100" }
    if (score >= 60) return { level: t.good, color: "text-yellow-600", bgColor: "bg-yellow-100" }
    return { level: t.needsWork, color: "text-red-600", bgColor: "bg-red-100" }
  }

  const downloadReport = () => {
    if (!selectedStudent) return

    const reportContent = `
RAPPORT DE PROGRÈS - ${selectedStudent.firstName} ${selectedStudent.lastName}
Date: ${new Date().toLocaleDateString()}
Niveau: ${selectedStudent.grade}ème année

STATISTIQUES GÉNÉRALES:
- Activités totales: ${totalActivities}
- Score moyen: ${averageScore}%
- Performance: ${getPerformanceLevel(averageScore).level}

ACTIVITÉS RÉCENTES:
${childResults
  .slice(0, 10)
  .map(
    (result) =>
      `- ${result.gameType}: ${result.score}/${result.maxScore} (${Math.round((result.score / result.maxScore) * 100)}%) - ${new Date(result.date).toLocaleDateString()}`,
  )
  .join("\n")}

RECOMMANDATIONS:
${averageScore >= 80 ? "- Continuez sur cette excellente lancée !" : "- Encouragez plus de pratique dans les domaines faibles"}
- Planifiez des sessions d'étude régulières
- Récompensez les progrès accomplis
${averageScore < 60 ? "- Contactez l'enseignant pour un soutien supplémentaire" : ""}
    `

    const element = document.createElement("a")
    const file = new Blob([reportContent], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `rapport_${selectedStudent.firstName}_${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Child Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            {t.myChildren}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedChild} onValueChange={setSelectedChild}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder={t.selectChild} />
            </SelectTrigger>
            <SelectContent>
              {students.map((student) => (
                <SelectItem key={student.id} value={student.id}>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    {student.firstName} {student.lastName} ({student.grade}ème année)
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedStudent && (
        <>
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4 text-center">
                <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-800">{totalActivities}</p>
                <p className="text-blue-600 text-sm">{t.totalActivities}</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4 text-center">
                <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-800">{averageScore}%</p>
                <p className="text-green-600 text-sm">{t.averageScore}</p>
              </CardContent>
            </Card>

            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="p-4 text-center">
                <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div
                  className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getPerformanceLevel(averageScore).bgColor} ${getPerformanceLevel(averageScore).color}`}
                >
                  {getPerformanceLevel(averageScore).level}
                </div>
                <p className="text-purple-600 text-sm mt-2">{t.performance}</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                {t.recentActivity}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {childResults.length > 0 ? (
                <div className="space-y-3">
                  {childResults.slice(0, 5).map((result, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{result.gameType}</p>
                        <p className="text-sm text-gray-600">{new Date(result.date).toLocaleDateString()}</p>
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
                        <p className="text-xs text-gray-500 mt-1">
                          {result.score}/{result.maxScore}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">{t.noActivity}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-5 h-5 mr-2" />
                {t.recommendations}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {averageScore >= 80 ? (
                  <div className="flex items-start p-3 bg-green-50 rounded-lg">
                    <Star className="w-5 h-5 text-green-600 mr-3 mt-0.5" />
                    <p className="text-green-800">{t.encourageChild}</p>
                  </div>
                ) : (
                  <div className="flex items-start p-3 bg-yellow-50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
                    <p className="text-yellow-800">{t.practiceMore}</p>
                  </div>
                )}
                <div className="flex items-start p-3 bg-blue-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
                  <p className="text-blue-800">{t.scheduleStudy}</p>
                </div>
                <div className="flex items-start p-3 bg-purple-50 rounded-lg">
                  <Award className="w-5 h-5 text-purple-600 mr-3 mt-0.5" />
                  <p className="text-purple-800">{t.rewardProgress}</p>
                </div>
                {averageScore < 60 && (
                  <div className="flex items-start p-3 bg-red-50 rounded-lg">
                    <Users className="w-5 h-5 text-red-600 mr-3 mt-0.5" />
                    <p className="text-red-800">{t.contactTeacher}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )

  const renderProgress = () => (
    <div className="space-y-6">
      {selectedStudent && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                {t.weeklyProgress}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Progress by subject */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">{t.mathematics}</span>
                    <span className="text-sm text-gray-600">{averageScore}%</span>
                  </div>
                  <Progress value={averageScore} className="h-3" />
                </div>

                {/* Activity breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-800">
                      {childResults.filter((r) => r.gameType.includes("Exercice")).length}
                    </p>
                    <p className="text-blue-600 text-sm">{t.exercises}</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Star className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-800">
                      {childResults.filter((r) => r.gameType.includes("Jeu")).length}
                    </p>
                    <p className="text-green-600 text-sm">{t.games}</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-purple-800">
                      {childResults.filter((r) => r.gameType.includes("Quiz")).length}
                    </p>
                    <p className="text-purple-600 text-sm">{t.quizzes}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Results */}
          <Card>
            <CardHeader>
              <CardTitle>Résultats détaillés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {childResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{result.gameType}</h4>
                      <p className="text-sm text-gray-600">{new Date(result.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold">
                          {result.score}/{result.maxScore}
                        </span>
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
                      </div>
                      <Progress value={(result.score / result.maxScore) * 100} className="w-24 h-2 mt-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )

  const renderReports = () => (
    <div className="space-y-6">
      {selectedStudent && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Rapport de progrès - {selectedStudent.firstName}
              </CardTitle>
              <Button onClick={downloadReport} className="bg-blue-600 hover:bg-blue-700">
                <Download className="w-4 h-4 mr-2" />
                {t.downloadReport}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Informations générales</h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Nom:</strong> {selectedStudent.firstName} {selectedStudent.lastName}
                    </p>
                    <p>
                      <strong>Niveau:</strong> {selectedStudent.grade}ème année
                    </p>
                    <p>
                      <strong>Langue:</strong> {selectedStudent.language === "fr" ? "Français" : "العربية"}
                    </p>
                    <p>
                      <strong>Activités totales:</strong> {totalActivities}
                    </p>
                    <p>
                      <strong>Score moyen:</strong> {averageScore}%
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Performance</h3>
                  <div className="space-y-3">
                    <div className={`p-3 rounded-lg ${getPerformanceLevel(averageScore).bgColor}`}>
                      <div className="flex items-center">
                        <Award className={`w-5 h-5 mr-2 ${getPerformanceLevel(averageScore).color}`} />
                        <span className={`font-medium ${getPerformanceLevel(averageScore).color}`}>
                          {getPerformanceLevel(averageScore).level}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progression générale</span>
                        <span>{averageScore}%</span>
                      </div>
                      <Progress value={averageScore} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Activity Timeline */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Chronologie des activités</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {childResults
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .map((result, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div>
                          <span className="text-sm font-medium">{result.gameType}</span>
                          <span className="text-xs text-gray-500 ml-2">
                            {new Date(result.date).toLocaleDateString()}
                          </span>
                        </div>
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
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white shadow-sm border-b border-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Baby className="w-8 h-8 text-purple-600 mr-3" />
              <h1 className="text-xl font-bold text-purple-900">Einsteineur - Espace Parent</h1>
            </div>
            <nav className="flex items-center space-x-4">
              <Button
                variant={currentView === "overview" ? "default" : "ghost"}
                onClick={() => setCurrentView("overview")}
                className={currentView === "overview" ? "bg-purple-600 hover:bg-purple-700" : ""}
              >
                {t.overview}
              </Button>
              <Button
                variant={currentView === "progress" ? "default" : "ghost"}
                onClick={() => setCurrentView("progress")}
                className={currentView === "progress" ? "bg-purple-600 hover:bg-purple-700" : ""}
              >
                {t.progress}
              </Button>
              <Button
                variant={currentView === "reports" ? "default" : "ghost"}
                onClick={() => setCurrentView("reports")}
                className={currentView === "reports" ? "bg-purple-600 hover:bg-purple-700" : ""}
              >
                {t.reports}
              </Button>
              <Button variant="outline" onClick={onLogout} className="border-red-200 text-red-700 bg-transparent">
                {t.logout}
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-purple-900 mb-2">
            {t.welcome}, {parent.firstName}! 👨‍👩‍👧‍👦
          </h2>
          <p className="text-purple-700">Suivez les progrès de vos enfants en mathématiques</p>
        </div>

        {currentView === "overview" && renderOverview()}
        {currentView === "progress" && renderProgress()}
        {currentView === "reports" && renderReports()}
      </main>
    </div>
  )
}
