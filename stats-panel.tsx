"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, TrendingUp, Calendar, Award, Target, Clock } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
  gender: "boy" | "girl"
  familySituation: "both_parents" | "single_parent" | "guardian" | "other"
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

interface StatsPanelProps {
  student: Student
  gameResults: GameResult[]
}

export default function StatsPanel({ student, gameResults }: StatsPanelProps) {
  const translations = {
    fr: {
      statistics: "Statistiques",
      overview: "Vue d'ensemble",
      performance: "Performance",
      progress: "Progrès",
      totalGames: "Jeux joués",
      averageScore: "Score moyen",
      bestScore: "Meilleur score",
      recentGames: "Jeux récents",
      gameType: "Type de jeu",
      score: "Score",
      date: "Date",
      excellent: "Excellent",
      good: "Bien",
      needsImprovement: "À améliorer",
      noData: "Aucune donnée disponible",
      thisWeek: "Cette semaine",
      thisMonth: "Ce mois",
      familySituation: "Situation familiale",
      bothParents: "Deux parents",
      singleParent: "Parent unique",
      guardian: "Tuteur",
      other: "Autre",
    },
    ar: {
      statistics: "الإحصائيات",
      overview: "نظرة عامة",
      performance: "الأداء",
      progress: "التقدم",
      totalGames: "الألعاب المُلعبة",
      averageScore: "المتوسط",
      bestScore: "أفضل نتيجة",
      recentGames: "الألعاب الأخيرة",
      gameType: "نوع اللعبة",
      score: "النتيجة",
      date: "التاريخ",
      excellent: "ممتاز",
      good: "جيد",
      needsImprovement: "يحتاج تحسين",
      noData: "لا توجد بيانات متاحة",
      thisWeek: "هذا الأسبوع",
      thisMonth: "هذا الشهر",
      familySituation: "الوضع العائلي",
      bothParents: "والدان",
      singleParent: "والد واحد",
      guardian: "وصي",
      other: "آخر",
    },
  }

  const t = translations[student.language]

  // Couleurs basées sur le genre
  const getThemeColors = (gender: "boy" | "girl") => {
    if (gender === "girl") {
      return {
        primary: "text-pink-900",
        accent: "text-pink-600",
        cardAccent: "bg-pink-50 border-pink-200",
        iconColor: "text-pink-600",
      }
    } else {
      return {
        primary: "text-blue-900",
        accent: "text-blue-600",
        cardAccent: "bg-blue-50 border-blue-200",
        iconColor: "text-blue-600",
      }
    }
  }

  const themeColors = getThemeColors(student.gender)

  const totalGames = gameResults.length
  const averageScore =
    totalGames > 0
      ? Math.round(gameResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / totalGames)
      : 0
  const bestScore =
    totalGames > 0 ? Math.max(...gameResults.map((result) => (result.score / result.maxScore) * 100)) : 0

  const thisWeekResults = gameResults.filter(
    (result) => new Date(result.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  )

  const thisMonthResults = gameResults.filter(
    (result) => new Date(result.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  )

  const getPerformanceLevel = (score: number) => {
    if (score >= 80) return { level: t.excellent, color: "bg-green-100 text-green-800" }
    if (score >= 60) return { level: t.good, color: "bg-yellow-100 text-yellow-800" }
    return { level: t.needsImprovement, color: "bg-red-100 text-red-800" }
  }

  const getFamilySituationText = (situation: string) => {
    switch (situation) {
      case "both_parents":
        return t.bothParents
      case "single_parent":
        return t.singleParent
      case "guardian":
        return t.guardian
      case "other":
        return t.other
      default:
        return situation
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-2">
        <BarChart3 className={`w-8 h-8 ${themeColors.iconColor}`} />
        <h2 className={`text-2xl font-bold ${themeColors.primary}`}>{t.statistics}</h2>
      </div>

      {/* Student Info */}
      <Card className={themeColors.cardAccent}>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className={`text-sm ${themeColors.accent}`}>Nom</p>
              <p className={`font-semibold ${themeColors.primary}`}>
                {student.firstName} {student.lastName}
              </p>
            </div>
            <div>
              <p className={`text-sm ${themeColors.accent}`}>Niveau</p>
              <p className={`font-semibold ${themeColors.primary}`}>{student.grade}ème année</p>
            </div>
            <div>
              <p className={`text-sm ${themeColors.accent}`}>Genre</p>
              <p className={`font-semibold ${themeColors.primary}`}>{student.gender === "girl" ? "Fille" : "Garçon"}</p>
            </div>
            <div>
              <p className={`text-sm ${themeColors.accent}`}>{t.familySituation}</p>
              <p className={`font-semibold ${themeColors.primary}`}>
                {getFamilySituationText(student.familySituation)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Target className={`w-8 h-8 ${themeColors.iconColor} mx-auto mb-2`} />
            <p className={`text-2xl font-bold ${themeColors.primary}`}>{totalGames}</p>
            <p className={`${themeColors.accent} text-sm`}>{t.totalGames}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-800">{averageScore}%</p>
            <p className="text-green-600 text-sm">{t.averageScore}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-yellow-800">{Math.round(bestScore)}%</p>
            <p className="text-yellow-600 text-sm">{t.bestScore}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-800">{thisWeekResults.length}</p>
            <p className="text-purple-600 text-sm">{t.thisWeek}</p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Progress */}
      <Card>
        <CardHeader>
          <CardTitle className={`${themeColors.primary} flex items-center`}>
            <TrendingUp className="w-5 h-5 mr-2" />
            {t.performance}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Score moyen global</span>
              <span className="text-sm font-bold">{averageScore}%</span>
            </div>
            <Progress value={averageScore} className="h-2" />
          </div>

          {thisWeekResults.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Cette semaine</span>
                <span className="text-sm font-bold">
                  {Math.round(
                    thisWeekResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) /
                      thisWeekResults.length,
                  )}
                  %
                </span>
              </div>
              <Progress
                value={Math.round(
                  thisWeekResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) /
                    thisWeekResults.length,
                )}
                className="h-2"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Games */}
      <Card>
        <CardHeader>
          <CardTitle className={`${themeColors.primary} flex items-center`}>
            <Clock className="w-5 h-5 mr-2" />
            {t.recentGames}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {gameResults.length > 0 ? (
            <div className="space-y-3">
              {gameResults.slice(0, 5).map((result, index) => {
                const percentage = Math.round((result.score / result.maxScore) * 100)
                const performance = getPerformanceLevel(percentage)

                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{result.gameType}</p>
                      <p className="text-sm text-gray-600">{new Date(result.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={performance.color}>
                        {result.score}/{result.maxScore} ({percentage}%)
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">{performance.level}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">{t.noData}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Game Type Performance */}
      {gameResults.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className={`${themeColors.primary}`}>Performance par type de jeu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(
                gameResults.reduce(
                  (acc, result) => {
                    if (!acc[result.gameType]) {
                      acc[result.gameType] = { total: 0, count: 0 }
                    }
                    acc[result.gameType].total += (result.score / result.maxScore) * 100
                    acc[result.gameType].count += 1
                    return acc
                  },
                  {} as Record<string, { total: number; count: number }>,
                ),
              ).map(([gameType, data]) => {
                const average = Math.round(data.total / data.count)
                return (
                  <div key={gameType}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">{gameType}</span>
                      <span className="text-sm font-bold">{average}%</span>
                    </div>
                    <Progress value={average} className="h-2" />
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
