"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Gamepad2, ArrowRight, Star } from "lucide-react"
import NumberGame from "./games/number-game"
import OperationGame from "./games/operation-game"
import GeometryGame from "./games/geometry-game"
import FractionGame from "./games/fraction-game"
import MeasurementGame from "./games/measurement-game"
import ProblemGame from "./games/problem-game"
import TimeGame from "./games/time-game"
import QuizGame from "./games/quiz-game"
import UnitSelector from "./games/unit-selector"
import CustomExerciseGame from "./games/custom-exercise-game"

interface Student {
  id: string
  firstName: string
  lastName: string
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

interface GameSelectorProps {
  student: Student
  customExercises: CustomExercise[]
  onAddResult: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function GameSelector({ student, customExercises, onAddResult }: GameSelectorProps) {
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [selectedCustomExercise, setSelectedCustomExercise] = useState<CustomExercise | null>(null)

  const translations = {
    fr: {
      selectGame: "Choisir un jeu",
      backToSelection: "Retour à la sélection",
      customExercises: "Exercices personnalisés",
      fromTeachers: "De vos professeurs",
      games: {
        units: {
          title: "Programme Scolaire",
          description: "Exercices et quiz par unités",
          icon: "📚",
        },
        numbers: {
          title: "Jeu des Nombres",
          description: "Apprendre à compter et reconnaître les nombres",
          icon: "🔢",
        },
        operations: {
          title: "Opérations Magiques",
          description: "Addition, soustraction, multiplication et division",
          icon: "➕",
        },
        geometry: {
          title: "Formes et Géométrie",
          description: "Découvrir les formes géométriques",
          icon: "📐",
        },
        fractions: {
          title: "Fractions Amusantes",
          description: "Comprendre les fractions avec des exemples visuels",
          icon: "🍕",
        },
        measurement: {
          title: "Mesures et Unités",
          description: "Longueur, masse, volume et temps",
          icon: "📏",
        },
        problems: {
          title: "Résolution de Problèmes",
          description: "Problèmes mathématiques du quotidien",
          icon: "🧩",
        },
      },
    },
    ar: {
      selectGame: "اختر لعبة",
      backToSelection: "العودة للاختيار",
      customExercises: "تمارين مخصصة",
      fromTeachers: "من أساتذتك",
      games: {
        units: {
          title: "المنهج المدرسي",
          description: "تمارين واختبارات حسب الوحدات",
          icon: "📚",
        },
        numbers: {
          title: "لعبة الأرقام",
          description: "تعلم العد والتعرف على الأرقام",
          icon: "🔢",
        },
        operations: {
          title: "العمليات السحرية",
          description: "الجمع والطرح والضرب والقسمة",
          icon: "➕",
        },
        geometry: {
          title: "الأشكال والهندسة",
          description: "اكتشف الأشكال الهندسية",
          icon: "📐",
        },
        fractions: {
          title: "الكسور الممتعة",
          description: "فهم الكسور بأمثلة بصرية",
          icon: "🍕",
        },
        measurement: {
          title: "القياسات والوحدات",
          description: "الطول والكتلة والحجم والوقت",
          icon: "📏",
        },
        problems: {
          title: "حل المسائل",
          description: "مسائل رياضية من الحياة اليومية",
          icon: "🧩",
        },
      },
    },
  }

  const t = translations[student.language]

  const getThemeColors = (gender: "boy" | "girl") => {
    if (gender === "girl") {
      return {
        primary: "from-pink-600 to-purple-600",
        accent: "text-pink-600",
        button: "bg-pink-600 hover:bg-pink-700",
        border: "border-pink-200",
        cardAccent: "bg-pink-50 border-pink-200",
      }
    } else {
      return {
        primary: "from-blue-600 to-purple-600",
        accent: "text-blue-600",
        button: "bg-blue-600 hover:bg-blue-700",
        border: "border-blue-200",
        cardAccent: "bg-blue-50 border-blue-200",
      }
    }
  }

  const themeColors = getThemeColors(student.gender)

  const gameTypes = [
    { id: "units", ...t.games.units, color: "bg-indigo-600", available: true, featured: true },
    { id: "numbers", ...t.games.numbers, color: "bg-blue-500", available: true },
    { id: "operations", ...t.games.operations, color: "bg-green-500", available: true },
    { id: "geometry", ...t.games.geometry, color: "bg-purple-500", available: Number.parseInt(student.grade) >= 3 },
    { id: "fractions", ...t.games.fractions, color: "bg-orange-500", available: Number.parseInt(student.grade) >= 3 },
    { id: "measurement", ...t.games.measurement, color: "bg-pink-500", available: Number.parseInt(student.grade) >= 2 },
    { id: "problems", ...t.games.problems, color: "bg-indigo-500", available: Number.parseInt(student.grade) >= 3 },
    {
      id: "time",
      title: student.language === "fr" ? "L'Heure et le Temps" : "الوقت والساعة",
      description:
        student.language === "fr"
          ? Number.parseInt(student.grade) >= 5
            ? "Apprendre à lire l'heure"
            : "Notions de temps"
          : Number.parseInt(student.grade) >= 5
            ? "تعلم قراءة الساعة"
            : "مفاهيم الوقت",
      icon: "🕐",
      color: "bg-blue-500",
      available: true,
    },
    {
      id: "quiz",
      title: student.language === "fr" ? "Quiz Mathématiques" : "اختبار الرياضيات",
      description: student.language === "fr" ? "Quiz rapide avec chronomètre" : "اختبار سريع مع مؤقت",
      icon: "🧠",
      color: "bg-indigo-500",
      available: Number.parseInt(student.grade) >= 4,
    },
  ]

  const renderGame = () => {
    if (selectedCustomExercise) {
      return <CustomExerciseGame exercise={selectedCustomExercise} student={student} onComplete={onAddResult} />
    }

    switch (selectedGame) {
      case "units":
        return <UnitSelector student={student} onAddResult={onAddResult} />
      case "numbers":
        return <NumberGame student={student} onComplete={onAddResult} />
      case "operations":
        return <OperationGame student={student} onComplete={onAddResult} />
      case "geometry":
        return <GeometryGame student={student} onComplete={onAddResult} />
      case "fractions":
        return <FractionGame student={student} onComplete={onAddResult} />
      case "measurement":
        return <MeasurementGame student={student} onComplete={onAddResult} />
      case "problems":
        return <ProblemGame student={student} onComplete={onAddResult} />
      case "time":
        return <TimeGame student={student} onComplete={onAddResult} />
      case "quiz":
        return <QuizGame student={student} onComplete={onAddResult} />
      default:
        return <div>Jeu en développement...</div>
    }
  }

  if (selectedGame || selectedCustomExercise) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => {
              setSelectedGame(null)
              setSelectedCustomExercise(null)
            }}
            className={`${themeColors.border} ${themeColors.accent} hover:${student.gender === "girl" ? "bg-pink-50" : "bg-blue-50"}`}
          >
            <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
            {t.backToSelection}
          </Button>
        </div>
        {renderGame()}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card className={`bg-gradient-to-r ${themeColors.primary} text-white border-0`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Gamepad2 className="w-8 h-8 mr-3" />
                {t.selectGame}
              </h2>
              <p className={`${student.gender === "girl" ? "text-pink-100" : "text-blue-100"}`}>
                Niveau {student.grade} • {student.language === "fr" ? "Français" : "العربية"}
              </p>
            </div>
            <div className="text-6xl animate-bounce">{student.gender === "girl" ? "🦄" : "🎮"}</div>
          </div>
        </CardContent>
      </Card>

      {/* Custom Exercises Section */}
      {customExercises.length > 0 && (
        <div className="space-y-4">
          <Card className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center">
                <Star className="w-6 h-6 mr-3" />
                <div>
                  <h3 className="text-lg font-bold">{t.customExercises}</h3>
                  <p className="text-sm opacity-90">{t.fromTeachers}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customExercises.map((exercise) => (
              <Card
                key={exercise.id}
                className="hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 border-2 border-orange-200"
                onClick={() => setSelectedCustomExercise(exercise)}
              >
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg text-purple-900">{exercise.title}</CardTitle>
                    <Badge
                      className={exercise.type === "quiz" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}
                    >
                      {exercise.type === "quiz" ? "Quiz" : "Exercice"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-purple-600 text-sm mb-3">{exercise.description}</p>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{exercise.questions.length} questions</span>
                    <span>{new Date(exercise.createdAt).toLocaleDateString()}</span>
                  </div>
                  <Badge className="bg-orange-100 text-orange-800 mt-2">⭐ Nouveau</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Programme scolaire en vedette */}
      <Card
        className="hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 border-2 border-indigo-200"
        onClick={() => setSelectedGame("units")}
      >
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-4xl">📚</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-purple-900 mb-2">{t.games.units.title}</h3>
                <p className="text-purple-600">{t.games.units.description}</p>
                <Badge className="bg-indigo-100 text-indigo-800 mt-2">⭐ Recommandé</Badge>
              </div>
            </div>
            <div className="text-6xl animate-pulse">🎯</div>
          </div>
        </CardContent>
      </Card>

      {/* Autres jeux */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gameTypes.slice(1).map((game) => (
          <Card
            key={game.id}
            className={`hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 ${
              game.available ? "opacity-100" : "opacity-50"
            }`}
            onClick={() => game.available && setSelectedGame(game.id)}
          >
            <CardHeader className="pb-4">
              <div className={`w-16 h-16 ${game.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className="text-3xl">{game.icon}</span>
              </div>
              <CardTitle className="text-center text-purple-900">{game.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-purple-600 text-sm mb-4">{game.description}</p>
              {game.available ? (
                <Badge className="bg-green-100 text-green-800">Disponible</Badge>
              ) : (
                <Badge className="bg-gray-100 text-gray-600">Niveau {Math.max(2, 3)}+</Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Encouragement */}
      <Card className={themeColors.cardAccent}>
        <CardContent className="p-6 text-center">
          <div className="flex justify-center space-x-4 mb-4">
            <span className="text-4xl animate-bounce">{student.gender === "girl" ? "🦄" : "🦊"}</span>
            <span className="text-4xl animate-pulse">{student.gender === "girl" ? "🌸" : "🐻"}</span>
            <span className="text-4xl animate-bounce">{student.gender === "girl" ? "✨" : "🦁"}</span>
          </div>
          <p className={`${student.gender === "girl" ? "text-pink-800" : "text-blue-800"} font-medium`}>
            {student.language === "fr"
              ? customExercises.length > 0
                ? "Commence par les nouveaux exercices de tes professeurs !"
                : "Commence par le Programme Scolaire pour suivre ton niveau !"
              : customExercises.length > 0
                ? "ابدأ بالتمارين الجديدة من أساتذتك!"
                : "ابدأ بالمنهج المدرسي لمتابعة مستواك!"}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
