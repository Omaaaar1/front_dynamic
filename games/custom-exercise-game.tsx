"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Clock, Trophy, Star, BookOpen } from "lucide-react"

interface Student {
  id: string
  firstName: string
  lastName: string
  grade: string
  language: "fr" | "ar"
  gender: "boy" | "girl"
  familySituation: "both_parents" | "single_parent" | "guardian" | "other"
  personalSituation: any
}

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

interface CustomExercise {
  id: string
  title: string
  description: string
  grade: string
  type: "exercise" | "quiz"
  questions: Question[]
  createdBy: string
  createdAt: string
  isActive: boolean
}

interface CustomExerciseGameProps {
  exercise: CustomExercise
  student: Student
  onComplete: (result: { gameType: string; score: number; maxScore: number }) => void
}

export default function CustomExerciseGame({ exercise, student, onComplete }: CustomExerciseGameProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const [timeLeft, setTimeLeft] = useState(exercise.type === "quiz" ? 30 : 60) // 30s for quiz, 60s for exercise
  const [gameCompleted, setGameCompleted] = useState(false)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(exercise.questions.length).fill(null))

  const translations = {
    fr: {
      question: "Question",
      of: "sur",
      timeLeft: "Temps restant",
      nextQuestion: "Question suivante",
      showExplanation: "Voir l'explication",
      hideExplanation: "Masquer l'explication",
      correct: "Correct !",
      incorrect: "Incorrect",
      finalScore: "Score final",
      excellent: "Excellent !",
      good: "Bien joué !",
      needsImprovement: "Continue tes efforts !",
      playAgain: "Rejouer",
      explanation: "Explication",
      selectAnswer: "Sélectionnez une réponse",
      submit: "Valider",
      timeUp: "Temps écoulé !",
      completed: "Exercice terminé !",
    },
    ar: {
      question: "سؤال",
      of: "من",
      timeLeft: "الوقت المتبقي",
      nextQuestion: "السؤال التالي",
      showExplanation: "عرض التفسير",
      hideExplanation: "إخفاء التفسير",
      correct: "صحيح!",
      incorrect: "خطأ",
      finalScore: "النتيجة النهائية",
      excellent: "ممتاز!",
      good: "أحسنت!",
      needsImprovement: "واصل المحاولة!",
      playAgain: "العب مرة أخرى",
      explanation: "التفسير",
      selectAnswer: "اختر إجابة",
      submit: "تأكيد",
      timeUp: "انتهى الوقت!",
      completed: "انتهى التمرين!",
    },
  }

  const t = translations[student.language]

  const getThemeColors = (gender: "boy" | "girl") => {
    if (gender === "girl") {
      return {
        primary: "from-pink-500 via-rose-500 to-fuchsia-600",
        secondary: "from-pink-400 to-rose-500",
        accent: "text-pink-600",
        button: "bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 shadow-lg hover:shadow-pink-500/25",
        correct: "bg-gradient-to-r from-pink-100 to-rose-100 border-2 border-pink-400 text-pink-800 shadow-md",
        incorrect: "bg-gradient-to-r from-red-100 to-pink-100 border-2 border-red-400 text-red-800 shadow-md",
        cardBg: "bg-gradient-to-br from-pink-50 to-rose-50",
        textPrimary: "text-pink-700",
        textSecondary: "text-rose-600",
      }
    } else {
      return {
        primary: "from-blue-500 via-indigo-500 to-purple-600",
        secondary: "from-blue-400 to-indigo-500",
        accent: "text-blue-600",
        button: "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-blue-500/25",
        correct: "bg-gradient-to-r from-blue-100 to-indigo-100 border-2 border-blue-400 text-blue-800 shadow-md",
        incorrect: "bg-gradient-to-r from-red-100 to-orange-100 border-2 border-red-400 text-red-800 shadow-md",
        cardBg: "bg-gradient-to-br from-blue-50 to-indigo-50",
        textPrimary: "text-blue-700",
        textSecondary: "text-indigo-600",
      }
    }
  }

  const themeColors = getThemeColors(student.gender)
  const currentQuestion = exercise.questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / exercise.questions.length) * 100

  useEffect(() => {
    if (timeLeft > 0 && !showResult && !gameCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !showResult) {
      handleSubmitAnswer()
    }
  }, [timeLeft, showResult, gameCompleted])

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null && timeLeft > 0) return

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer
    if (isCorrect) {
      setScore(score + 1)
    }

    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = selectedAnswer
    setAnswers(newAnswers)

    setShowResult(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < exercise.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setShowResult(false)
      setShowExplanation(false)
      setTimeLeft(exercise.type === "quiz" ? 30 : 60)
    } else {
      setGameCompleted(true)
      onComplete({
        gameType: `${exercise.type}: ${exercise.title}`,
        score,
        maxScore: exercise.questions.length,
      })
    }
  }

  const resetGame = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setShowExplanation(false)
    setTimeLeft(exercise.type === "quiz" ? 30 : 60)
    setGameCompleted(false)
    setAnswers(new Array(exercise.questions.length).fill(null))
  }

  const getScoreMessage = () => {
    const percentage = (score / exercise.questions.length) * 100
    if (percentage >= 80) return t.excellent
    if (percentage >= 60) return t.good
    return t.needsImprovement
  }

  if (gameCompleted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div
              className={`w-20 h-20 bg-gradient-to-r ${themeColors.primary} rounded-full flex items-center justify-center`}
            >
              <Trophy className="w-10 h-10 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl text-purple-900">{t.completed}</CardTitle>
          <Badge className="bg-green-100 text-green-800 text-lg px-4 py-2">
            {exercise.type === "quiz" ? "Quiz" : "Exercice"}: {exercise.title}
          </Badge>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-purple-900">{t.finalScore}</h3>
            <div className="text-4xl font-bold text-green-600">
              {score}/{exercise.questions.length}
            </div>
            <p className="text-lg text-purple-700">{getScoreMessage()}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {Math.round((score / exercise.questions.length) * 100)}%
              </div>
              <div className="text-sm text-blue-700">Pourcentage</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{score}</div>
              <div className="text-sm text-green-700">Bonnes réponses</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{exercise.questions.length}</div>
              <div className="text-sm text-purple-700">Questions totales</div>
            </div>
          </div>

          <Button onClick={resetGame} className={`${themeColors.button} px-8 py-3 text-lg`}>
            <Star className="w-5 h-5 mr-2" />
            {t.playAgain}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card className={`bg-gradient-to-r ${themeColors.primary} text-white border-0`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <BookOpen className="w-8 h-8 mr-3" />
                {exercise.title}
              </h2>
              <p className={`${themeColors.textSecondary} font-medium`}>
                {exercise.description}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">
                {currentQuestionIndex + 1}/{exercise.questions.length}
              </div>
              <div className="text-sm opacity-90">{t.question}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress and Timer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Progression</span>
              <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-orange-600" />
                <span className="text-sm font-medium text-gray-700">{t.timeLeft}</span>
              </div>
              <div className={`text-lg font-bold ${timeLeft <= 10 ? "text-red-600" : "text-orange-600"}`}>
                {timeLeft}s
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl text-purple-900">
            {t.question} {currentQuestionIndex + 1} {t.of} {exercise.questions.length}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-lg text-gray-800 p-4 bg-gray-50 rounded-lg">{currentQuestion.question}</div>

          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.options.map((option, index) => (
              <Button
                key={index}
                variant={selectedAnswer === index ? "default" : "outline"}
                className={`p-4 h-auto text-left justify-start ${
                  selectedAnswer === index ? themeColors.button : "hover:bg-gray-50"
                } ${
                  showResult
                    ? index === currentQuestion.correctAnswer
                      ? "bg-green-100 border-green-500 text-green-800 hover:bg-green-100"
                      : selectedAnswer === index && index !== currentQuestion.correctAnswer
                        ? "bg-red-100 border-red-500 text-red-800 hover:bg-red-100"
                        : ""
                    : ""
                }`}
                onClick={() => !showResult && setSelectedAnswer(index)}
                disabled={showResult}
              >
                <div className="flex items-center">
                  <div
                    className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                      selectedAnswer === index ? "border-white bg-white/20" : "border-gray-400"
                    }`}
                  >
                    {selectedAnswer === index && <div className="w-3 h-3 rounded-full bg-white" />}
                  </div>
                  <span className="text-base">{option}</span>
                  {showResult && index === currentQuestion.correctAnswer && (
                    <CheckCircle className="w-5 h-5 ml-auto text-green-600" />
                  )}
                  {showResult && selectedAnswer === index && index !== currentQuestion.correctAnswer && (
                    <XCircle className="w-5 h-5 ml-auto text-red-600" />
                  )}
                </div>
              </Button>
            ))}
          </div>

          {showResult && (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-lg border-2 ${
                  selectedAnswer === currentQuestion.correctAnswer ? themeColors.correct : themeColors.incorrect
                }`}
              >
                <div className="flex items-center">
                  {selectedAnswer === currentQuestion.correctAnswer ? (
                    <CheckCircle className="w-6 h-6 mr-2 text-green-600" />
                  ) : (
                    <XCircle className="w-6 h-6 mr-2 text-red-600" />
                  )}
                  <span className="font-semibold">
                    {selectedAnswer === currentQuestion.correctAnswer ? t.correct : t.incorrect}
                  </span>
                </div>
              </div>

              {currentQuestion.explanation && (
                <div className="space-y-2">
                  <Button variant="outline" onClick={() => setShowExplanation(!showExplanation)} className="w-full">
                    {showExplanation ? t.hideExplanation : t.showExplanation}
                  </Button>
                  {showExplanation && (
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-900 mb-2">{t.explanation}:</h4>
                      <p className="text-blue-800">{currentQuestion.explanation}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex justify-center">
            {!showResult ? (
              <Button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className={`${themeColors.button} px-8 py-3 text-lg`}
              >
                {t.submit}
              </Button>
            ) : (
              <Button onClick={handleNextQuestion} className={`${themeColors.button} px-8 py-3 text-lg`}>
                {currentQuestionIndex < exercise.questions.length - 1 ? t.nextQuestion : t.completed}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
